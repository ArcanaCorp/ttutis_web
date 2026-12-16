// Servicio del login, equivalente a la lógica de un controller en Laravel.
// api/auth/route.js conecta los endpoints con estas operaciones del servidor.
import "server-only";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { AuthError, selectMembership, validateMembershipId, getRolePath, assertRole, ROLE_PATHS } from "@/features/components/helpers/login/access.helper";
import { validateCredentials, validateEmailCredentials, hashCode, generateMembershipCode } from "@/features/components/helpers/login/code.helper";
import { getAuthContext } from "@/features/auth/api/queries";
import { saveMembership, clearMembership, requireAccess } from "./session.services";

// ESTO E SPARA COMPROBAR EL FORMATO DE LOS DATOS DE ENTRADA Y LANZAR ERRORES DE AUTENTICACIÓN SI SON INCORRECTOS.
export async function login(input) {
  if (Object.hasOwn(input, "identifier")) {
    if (typeof input.identifier !== "string" || !input.identifier.trim()
      || Object.hasOwn(input, "email") || Object.hasOwn(input, "code")) {
      throw new AuthError("INVALID_CREDENTIALS_FORMAT", "Ingresa tu correo o código y tu contraseña.", 400);
    }
    const { identifier, ...credentials } = input;
    const value = identifier.trim();
    return value.includes("@")
      ? loginWithEmail({ ...credentials, email: value })
      : loginWithCode({ ...credentials, code: value });
  }
  return Object.hasOwn(input, "email") ? loginWithEmail(input) : loginWithCode(input);
}
//ESTO ES PARA LOGARSE USANDO EL CORREO ELECTRÓNICO Y LA CONTRASEÑA. SI EL USUARIO TIENE VARIAS MEMBRESÍAS ADMIN,
//  SE LE PIDE QUE ESCOJA UNA.
export async function loginWithEmail(input) {
  const { email, password } = validateEmailCredentials(input);
  const admin = createAdminClient();
  await consumeLoginAttempt(admin, hashCode(`email:${email}`));
  const supabase = await createClient({ writable: true });
  await signIn(supabase, email, password);

  try {
    const context = await getAuthContext(supabase);
    const memberships = context.memberships.filter((membership) => membership.roles.includes("ADMIN"));
    if (!memberships.length) {
      throw new AuthError("ROLE_FORBIDDEN", "Tu cuenta no tiene acceso administrativo. Los docentes ingresan con su código.", 403);
    }
    // UNA CUENTA TIENE UN A MEMBRESIA ASI COMO UNA INSTITUCION ACTIVA, PERO SI TIENE VARIAS MEMBRESIAS ADMIN, SE LE PIDE QUE ESCOJA UNA.
    await clearMembership();
    if (memberships.length > 1 && !input.membershipId) {
      return { ...context, memberships, activeMembership: null, needsMembership: true, nextPath: null };
    }
    const membership = selectMembership({ ...context, memberships }, input.membershipId
      ? validateMembershipId(input.membershipId) : undefined);
    await saveMembership(membership.id);
    return { ...context, activeMembership: membership, needsMembership: false, nextPath: ROLE_PATHS.ADMIN };
  } catch (error) {
    await supabase.auth.signOut({ scope: "local" });
    await clearMembership();
    throw error;
  }
}

//ES PARA RECONOCER SI EXSITE UN PROFESOR  Y SI TINEN MEMBRESIA ACTIVA TENIENDO ENCUENTA LA INSTITUCION, 
// SI NO EXISTE O NO TIENE MEMBRESIA ACTIVA, SE LANZA UN ERROR DE AUTENTICACION. 
export async function loginWithCode(input) {
  const { code, password } = validateCredentials(input);
  const admin = createAdminClient();
  const codeHash = hashCode(code);
  await consumeLoginAttempt(admin, hashCode(`login:${codeHash}`));

  const { data: entry, error: lookupError } = await admin.rpc("ttutis_lookup_membership_login", {
    p_code_hash: codeHash,
  }).maybeSingle();
  if (lookupError) throw unavailable();

  const supabase = await createClient({ writable: true });
  // INDICA SI SU CODICGO FUE REVOCADO O SI SU CONTRASEÑA ES INCORRECTA.

  const user = await signIn(supabase, entry?.email ?? `unknown-${codeHash}@login.invalid`, password);
  if (!entry || user.id !== entry.user_id) {
    await supabase.auth.signOut({ scope: "local" });
    throw invalidCredentials();
  }

  //PREVIENE DE CUENTAS CON MEMBRESIAS REVOCADAS DE MAESTROS PUEDAN INICIAR SESION
 
  try {
    const context = await getAuthContext(supabase);
    const membership = selectMembership(context, entry.membership_id);
    assertRole(membership, ["TEACHER"]);
    
    const { data: used, error: usedError } = await admin.rpc("ttutis_mark_login_code_used", {
      p_code_hash: codeHash, p_user_id: context.user.id,
    });
    if (usedError) throw unavailable();
    if (!used) throw new AuthError("INVALID_CREDENTIALS", "Código o contraseña incorrectos.", 401);
    await saveMembership(membership.id);
    return { ...context, activeMembership: membership, needsMembership: false, nextPath: ROLE_PATHS.TEACHER };
  } catch (error) {
    // Un fallo de autorización no debe dejar una sesión recién creada utilizable.
    await supabase.auth.signOut({ scope: "local" });
    await clearMembership();
    throw error;
  }
}
//
export async function logout() {
  const supabase = await createClient({ writable: true });
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw unavailable();
  await clearMembership();
  return { nextPath: "/login" };
}

// ES PARA EL CAMBIO DE LAS MEMBRESIAS TENIENDO EN CUENTA LA INSTITUCION.
export async function changeMembership(input) {
  const membershipId = validateMembershipId(input.membershipId);
  const context = await getAuthContext();
  const membership = selectMembership(context, membershipId);
  await saveMembership(membership.id);
  return { activeMembership: membership, nextPath: getRolePath(membership) };
}
// El filtro institucional impide que un ADMIN use el cliente privilegiado
  // sobre otra institución. 
export async function issueMembershipCode(input) {
  const membershipId = validateMembershipId(input.membershipId);
  const session = await requireAccess({ roles: ["ADMIN"] });
  const admin = createAdminClient();
  const { data: target, error } = await admin.from("memberships").select("id")
    .eq("id", membershipId).eq("institution_id", session.activeMembership.institutionId)
    .eq("status", "active").maybeSingle();
  if (error) throw unavailable();
  if (!target) throw new AuthError("MEMBERSHIP_FORBIDDEN", "La membresía no está activa en tu institución.", 403);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const generated = generateMembershipCode();
    const { error: issueError } = await admin.rpc("ttutis_rotate_membership_login_code", {
      p_membership_id: membershipId,
      p_actor_id: session.user.id,
      p_institution_id: session.activeMembership.institutionId,
      p_code_hash: generated.codeHash,
      p_code_suffix: generated.codeSuffix,
    });
    if (!issueError) return { membershipId, code: generated.code };
    if (issueError.code === "42501") {
      throw new AuthError("MEMBERSHIP_FORBIDDEN", "No tienes autorización para generar ese código.", 403);
    }
    // Una colisión del hash no se resuelve reutilizando el código: se sortea otro.
    if (issueError.code !== "23505") throw unavailable();
  }
  throw unavailable();
}

function unavailable() {
  return new AuthError("AUTH_UNAVAILABLE", "No se pudo completar la autenticación. Revisa la configuración del servidor.", 503);
}
//para el consumo de intentos de inicio de sesión, si hay demasiados intentos, se lanza un error de autenticación.
async function consumeLoginAttempt(admin, fingerprint) {
  const { data: allowed, error } = await admin.rpc("ttutis_consume_login_attempt", { p_fingerprint: fingerprint });
  if (error) throw unavailable();
  if (!allowed) throw new AuthError("TOO_MANY_ATTEMPTS", "Demasiados intentos. Intenta nuevamente más tarde.", 429);
}
//Es para iniciar sesión con el correo electrónico y la contraseña. 
// Si hay un error de autenticación, se lanza un error correspondiente.
async function signIn(supabase, email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error?.status === 429) throw new AuthError("TOO_MANY_ATTEMPTS", "Demasiados intentos. Intenta nuevamente más tarde.", 429);
  if (error && (error.status >= 500 || error.name === "AuthRetryableFetchError")) throw unavailable();
  if (error || !data?.user) throw invalidCredentials();
  return data.user;
}
//para indicar que las credenciales son inválidas, ya sea por correo electrónico o código incorrecto,
//  se lanza un error de autenticación.
function invalidCredentials() {
  return new AuthError("INVALID_CREDENTIALS", "Correo, código o contraseña incorrectos.", 401);
}

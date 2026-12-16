// Servicio de sesión de autenticación; las páginas privadas reutilizan estas
// funciones sin duplicar las comprobaciones de membresía e institución.
import "server-only";
import { cookies } from "next/headers";
import { getAuthContext } from "@/features/auth/api/queries";
import { AuthError, MEMBERSHIP_COOKIE, selectMembership, getRolePath, assertRole, assertPermission } from "@/features/components/helpers/login/access.helper";

// La cookie es solo una preferencia: cada uso comprueba de nuevo que el usuario
// conserve esa membresía activa.
export async function getSessionView(client) {
  const context = await getAuthContext(client);
  const membershipId = (await cookies()).get(MEMBERSHIP_COOKIE)?.value;
  const activeMembership = membershipId || context.memberships.length === 1
    ? selectMembership(context, membershipId)
    : null;
  return {
    ...context,
    activeMembership,
    needsMembership: !activeMembership && context.memberships.length > 1,
    nextPath: activeMembership ? getRolePath(activeMembership) : null,
  };
}

export async function requireAccess({ roles, permission, institutionId } = {}) {
  const session = await getSessionView();
  const membership = session.activeMembership ?? selectMembership(session);
  if (institutionId && institutionId !== membership.institutionId) {
    // Un identificador enviado por un formulario nunca cambia el tenant activo.
    throw new AuthError("INSTITUTION_FORBIDDEN", "La institución no corresponde a tu membresía activa.", 403);
  }
  if (roles) assertRole(membership, roles);
  if (permission) assertPermission(membership, permission);
  return { ...session, activeMembership: membership };
}
//GUARDA LA MEMBRESÍA ACTIVA EN LA COOKIE PARA QUE EL USUARIO NO TENGA QUE SELECCIONARLA NUEVAMENTE
// SIEMPRE QUE LA COOKIE SEA VÁLIDA Y CORRESPONDA A UNA MEMBRESÍA ACTIVA DEL USUARIO.
//SU TIEMPO DE VIDA ES DE 30 DÍAS, Y SE BORRA CUANDO EL USUARIO CIERRA SESIÓN.
export async function saveMembership(membershipId) {
  const store = await cookies();
  store.set(MEMBERSHIP_COOKIE, membershipId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearMembership() {
  (await cookies()).delete(MEMBERSHIP_COOKIE);
}

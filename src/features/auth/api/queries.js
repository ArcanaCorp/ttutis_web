
import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { AuthError } from "@/features/components/helpers/login/access.helper";

// React cache solo deduplica dentro del render actual: no conserva permisos
// entre peticiones. getUser consulta Auth y detecta usuarios eliminados/bloqueados.
export const getAuthContext = cache(async (client) => {
  const supabase = client ?? await createClient();
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError || !auth?.user) {
    if (authError && (authError.status >= 500 || authError.name === "AuthRetryableFetchError")) {
      throw new AuthError("AUTH_UNAVAILABLE", "El servicio de autenticación no está disponible.", 503);
    }
    throw new AuthError("UNAUTHENTICATED", "Inicia sesión para continuar.", 401);
  }

  const { data: profile, error: profileError } = await supabase.from("profiles")
    .select("id,first_name,last_name,phone,avatar_path,locale,is_active")
    .eq("id", auth.user.id).maybeSingle();
  if (profileError) throw databaseError();
  if (!profile?.is_active) {
    throw new AuthError("PROFILE_INACTIVE", "Tu perfil no está habilitado.", 403);
  }

  const [membershipsResult, platformResult] = await Promise.all([
    supabase.from("memberships").select(`
      id,institution_id,status,joined_at,
      institution:institutions!inner(id,name,slug,status),
      membership_roles(role:roles(id,code,name,role_permissions(permission:permissions(code))))
    `).eq("user_id", auth.user.id).eq("status", "active")
      .eq("institution.status", "active").order("id"),
    supabase.from("platform_admins").select("user_id").eq("user_id", auth.user.id).maybeSingle(),
  ]);
  if (membershipsResult.error || platformResult.error) throw databaseError();

  const memberships = (membershipsResult.data ?? []).map((row) => {
    const roles = (row.membership_roles ?? []).map((item) => item.role).filter(Boolean);
    return {
      id: row.id,
      institutionId: row.institution_id,
      institution: row.institution,
      roles: [...new Set(roles.map((role) => role.code))],
      permissions: [...new Set(roles.flatMap((role) => (role.role_permissions ?? [])
        .map((item) => item.permission?.code).filter(Boolean)))],
    };
  });

  return {
    user: { id: auth.user.id },
    profile,
    memberships,
    // Ser administrador de plataforma no concede un rol institucional implícito.
    isPlatformAdmin: Boolean(platformResult.data),
  };
});

function databaseError() {
  // No se devuelven detalles SQL, nombres internos de políticas ni credenciales.
  return new AuthError("ACCESS_UNAVAILABLE", "No se pudo verificar el acceso. Revisa la configuración de la base de datos.", 503);
}

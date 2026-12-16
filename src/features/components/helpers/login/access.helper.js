
// Reglas compartidas de membresía, roles, permisos y errores de autenticación.
export const MEMBERSHIP_COOKIE = "ttutis_membership_id";
export const ROLE_PATHS = Object.freeze({ ADMIN: "/admin", TEACHER: "/teacher" });

export class AuthError extends Error {
  constructor(code, message, status) {
    super(message);
    this.name = "AuthError";
    this.code = code;
    this.status = status;
  }
}

export function validateMembershipId(value) {
  if (typeof value !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) {
    throw new AuthError("INVALID_MEMBERSHIP", "La membresía debe ser un UUID válido.", 400);
  }
  return value;
}

export function selectMembership(context, membershipId) {
  if (membershipId) {
    const membership = context.memberships.find((item) => item.id === membershipId);
    if (!membership) {
      throw new AuthError("MEMBERSHIP_FORBIDDEN", "No tienes acceso activo a esa membresía.", 403);
    }
    return membership;
  }
  if (context.memberships.length === 0) {
    throw new AuthError("NO_ACTIVE_MEMBERSHIP", "No tienes una membresía activa en una institución activa.", 403);
  }
  if (context.memberships.length > 1) {
    throw new AuthError("MEMBERSHIP_REQUIRED", "Selecciona una membresía para continuar.", 409);
  }
  return context.memberships[0];
}

export function getRolePath(membership) {
  
  return Object.entries(ROLE_PATHS).find(([role]) => membership.roles.includes(role))?.[1] ?? null;
}

export function assertRole(membership, allowedRoles) {
  if (!allowedRoles.some((role) => membership.roles.includes(role))) {
    throw new AuthError("ROLE_FORBIDDEN", "Tu membresía no tiene el rol requerido.", 403);
  }
  return membership;
}

export function assertPermission(membership, permission) {
  if (!membership.permissions.includes(permission)) {
    throw new AuthError("PERMISSION_FORBIDDEN", "Tu membresía no tiene el permiso requerido.", 403);
  }
  return membership;
}

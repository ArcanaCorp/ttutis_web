import "server-only";
import { readJson } from "@/features/components/helpers/login/http.helper";
import { getSessionView } from "@/features/services/session.services";
import { login, logout, changeMembership, issueMembershipCode } from "@/features/services/service.services";

// Endpoints de autenticación para el registro central src/api/api.js.
// Es el puente dentro de app recibe HTTP.
export const authRoutes = [
  { method: "POST", path: "auth/login", handler: async (request) => login(await readJson(request)) },
  { method: "POST", path: "auth/logout", handler: () => logout() },
  { method: "GET", path: "auth/session", handler: () => getSessionView() },
  { method: "POST", path: "auth/membership", handler: async (request) => changeMembership(await readJson(request)) },
  { method: "POST", path: "auth/membership-code", handler: async (request) => issueMembershipCode(await readJson(request)) },
];

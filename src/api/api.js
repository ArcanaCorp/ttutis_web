import "server-only";
import { AuthError } from "@/features/components/helpers/login/access.helper";
import { authResponse } from "@/features/components/helpers/login/http.helper";
import { authRoutes } from "./auth/route";

// Registro central de la API de autenticación y servicios de TTUTIS. Se centra en la ruta /api
//  y delega a authRoutes para que seleccione el handler correcto.
const routes = [...authRoutes];


async function handleApi(request, { params }) {
  const { path } = await params;
  const pathname = path.join("/");
  const matchingRoutes = routes.filter((route) => route.path === pathname);
  const allowedMethods = matchingRoutes.map((route) => route.method);
  if (allowedMethods.includes("GET")) allowedMethods.push("HEAD");
  if (matchingRoutes.length) allowedMethods.push("OPTIONS");
  const allow = allowedMethods.join(", ");

  if (request.method === "OPTIONS" && matchingRoutes.length) {
    return new Response(null, { status: 204, headers: { Allow: allow, "Cache-Control": "private, no-store" } });
  }

  const method = request.method === "HEAD" ? "GET" : request.method;
  const route = matchingRoutes.find((entry) => entry.method === method);
  if (!route) {
    const response = await authResponse(request, async () => {
      if (matchingRoutes.length) throw new AuthError("METHOD_NOT_ALLOWED", "El método no está permitido para esta ruta.", 405);
      throw new AuthError("ROUTE_NOT_FOUND", "La ruta de API no existe.", 404);
    });
    if (matchingRoutes.length) response.headers.set("Allow", allow);
    return response;
  }

  return authResponse(request, () => route.handler(request), { mutation: method !== "GET" });
}

// Se centraran en la ruta /api y se delega a handleApi para que seleccione el handler correcto.
export { handleApi as GET, handleApi as HEAD, handleApi as POST,
  handleApi as PUT, handleApi as PATCH, handleApi as DELETE, handleApi as OPTIONS };

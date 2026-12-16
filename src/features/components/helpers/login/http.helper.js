// Helpers HTTP del login. El archivo central api/api.js los usa para conservar
// las mismas validaciones y respuestas al agrupar los endpoints.
import { AuthError } from "./access.helper";
import { unstable_rethrow } from "next/navigation";

// Las rutas de autenticación responden JSON sin caché compartida. El control de
// origen evita login/logout CSRF; clientes de consola pueden omitir Origin.
export function assertSameOrigin(request) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site"
    || (origin && origin !== new URL(request.url).origin)) {
    throw new AuthError("ORIGIN_FORBIDDEN", "El origen de la petición no está permitido.", 403);
  }
}

export async function readJson(request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    throw new AuthError("JSON_REQUIRED", "Envía un cuerpo application/json.", 415);
  }
  let body;
  try {
    // El login no necesita cargas grandes. El límite se aplica al stream real,
    // incluso cuando Content-Length falta o fue falseado por el cliente.
    const decoder = new TextDecoder();
    let text = "";
    let size = 0;
    for await (const chunk of request.body ?? []) {
      size += chunk.byteLength;
      if (size > 16_384) throw new AuthError("BODY_TOO_LARGE", "El cuerpo excede el límite de 16 KB.", 413);
      text += decoder.decode(chunk, { stream: true });
    }
    body = JSON.parse(text + decoder.decode());
  } catch (error) {
    if (error instanceof AuthError) throw error;
    throw new AuthError("INVALID_JSON", "El cuerpo JSON no es válido.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AuthError("INVALID_BODY", "El cuerpo debe ser un objeto JSON.", 400);
  }
  return body;
}

export async function authResponse(request, handler, { mutation = false } = {}) {
  const headers = { "Cache-Control": "private, no-store", Vary: "Cookie", "X-Content-Type-Options": "nosniff" };
  try {
    if (mutation) assertSameOrigin(request);
    return Response.json(await handler(), { headers });
  } catch (error) {
    // cookies() también lanza señales internas durante el prerender de Next:
    // deben continuar al framework, nunca convertirse en una respuesta JSON 500.
    unstable_rethrow(error);
    const expected = error instanceof AuthError;
    if (!expected) console.error("[auth] Falló una operación del backend:", error?.name ?? "Error");
    return Response.json({ error: {
      code: expected ? error.code : "INTERNAL_ERROR",
      message: expected ? error.message : "No se pudo completar la operación. Revisa la configuración del servidor.",
    } }, { status: expected ? error.status : 500, headers });
  }
}

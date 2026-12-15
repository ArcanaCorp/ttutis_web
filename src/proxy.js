import { updateSession } from "@/lib/supabase/proxy";

// Punto de entrada del Proxy de Next.js.
//
// Ejecuta la actualización de sesión de Supabase
// antes de continuar con la petición.
//
// No contiene lógica de negocio ni permisos
// específicos de ADMIN o TEACHER.

export async function proxy(request) {
    return await updateSession(request);
}

// Define las rutas en las que debe ejecutarse.
//
// Excluye archivos estáticos e imágenes.
export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};
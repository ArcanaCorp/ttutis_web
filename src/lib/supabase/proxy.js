import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { getSupabaseConfig } from "./env";

// Mantiene sincronizada la sesión de Supabase entre
// el navegador y los componentes del servidor.
//
// Evita que las sesiones expiren inesperadamente
// mientras el usuario utiliza TTUTIS.

export async function updateSession(request) {
    const { url, key } = getSupabaseConfig();

    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        url,
        key,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },

                setAll(cookiesToSet, headers) {

                    // Actualiza las cookies de la petición.
                    cookiesToSet.forEach(({ name, value }) => {
                        request.cookies.set(name, value);
                    });

                    // Genera una nueva respuesta.
                    supabaseResponse = NextResponse.next({
                        request,
                    });

                    // Envía las cookies actualizadas al navegador.
                    cookiesToSet.forEach(({ name, value, options }) => {
                        supabaseResponse.cookies.set(name, value, options);
                    });

                    // Conserva los encabezados de seguridad y caché.
                    Object.entries(headers ?? {}).forEach(([key, value]) => {
                        supabaseResponse.headers.set(key, value);
                    });
                },
            },
        }
    );

    // IMPORTANTE:
    // Verifica la autenticidad del token y permite renovar
    // la sesión cuando corresponda.
    // No eliminar esta llamada.
    await supabase.auth.getClaims();

    return supabaseResponse;
}

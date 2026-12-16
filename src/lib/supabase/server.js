import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { getSupabaseConfig } from "./env";

// Cada petición recibe su propio cliente y sus cookies; no se comparte sesión
// entre usuarios. Las mutaciones propagan errores de escritura de cookies.
    // Supabase consulta Date.now() al comprobar la expiración de la sesión.
    // Con partialPrefetching, cookies() puede resolverse durante el prerender:
    // io() reserva la creación y validación del cliente para la petición real.
export async function createClient({ writable = false } = {}) {

    await io();
    const cookieStore = await cookies();
    const { url, key } = getSupabaseConfig();

    return createServerClient(
        url,
        key,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) => {
                            cookieStore.set(name, value, options);
                        });
                    } catch (error) {
                        if (writable) throw error;
                        // Los Server Components no pueden modificar cookies.
                        // La renovación de sesión debe manejarse mediante proxy.
                    }
                },
            },
        }
    );
}

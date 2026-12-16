//es un cliente de Supabase con privilegios de administrador, que se utiliza para realizar operaciones administrativas en la base de datos.
//se hizo con fines de prueba.
import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./env";


export function createAdminClient() {
  const { url } = getSupabaseConfig();
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Configura SUPABASE_SECRET_KEY exclusivamente en el servidor.");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

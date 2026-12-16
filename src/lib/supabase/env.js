//aqui convertimos las variables de entorno de supabase  en un objeto de configuracion
//para que solo invocar en proxy.js, serve.js y otros.
export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    || process.env.NEXT_PUBLIC_SUPABASE_KEY;

  if (!url || !key) {
    throw new Error("Configura NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY en .env.local.");
  }

  if (key.startsWith("sb_secret_")) {
    throw new Error("Una clave secreta de Supabase no puede usarse como clave pública.");
  }

  
  if (key.split(".").length === 3) {
    let role;
    try {
      role = JSON.parse(atob(key.split(".")[1].replaceAll("-", "+").replaceAll("_", "/"))).role;
    } catch {
      throw new Error("La clave pública de Supabase tiene un formato inválido.");
    }
    if (role !== "anon") {
      throw new Error("La clave pública antigua debe tener el rol anon.");
    }
  }

  return { url, key };
}

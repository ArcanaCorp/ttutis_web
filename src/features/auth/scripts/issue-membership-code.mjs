// Bootstrap/recuperación desde una terminal del operador. Reutiliza el generador
// del backend y la RPC que comprueba ADMIN, tenant y auditoría. No se ejecuta al
// instalar ni al compilar: requiere credenciales del servidor y ejecución manual.
import nextEnv from "@next/env";
import { createClient } from "@supabase/supabase-js";
import { fileURLToPath } from "node:url";
import { generateMembershipCode } from "../../components/helpers/login/code.helper.js";
import { validateMembershipId } from "../../components/helpers/login/access.helper.js";
import { getSupabaseConfig } from "../../../lib/supabase/env.js";

// Resuelve la raíz desde este archivo para cargar .env.local incluso si el
// operador ejecuta el comando desde src/features/auth/scripts.
const projectRoot = fileURLToPath(new URL("../../../../", import.meta.url));
nextEnv.loadEnvConfig(projectRoot);

async function main() {
  const [membershipId, actorId, extra] = process.argv.slice(2);
  if (!membershipId || !actorId || extra) {
    throw new Error("Uso: node src/features/auth/scripts/issue-membership-code.mjs <membership-id> <admin-user-id>");
  }
  validateMembershipId(membershipId);
  validateMembershipId(actorId);
  const { url } = getSupabaseConfig();
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Falta SUPABASE_SECRET_KEY en .env.local.");
  const admin = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data: membership, error } = await admin.from("memberships")
    .select("institution_id").eq("id", membershipId).maybeSingle();
  if (error || !membership) throw new Error("No se pudo encontrar la membresía.");

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const generated = generateMembershipCode();
    const { error: issueError } = await admin.rpc("ttutis_rotate_membership_login_code", {
      p_membership_id: membershipId, p_actor_id: actorId,
      p_institution_id: membership.institution_id,
      p_code_hash: generated.codeHash, p_code_suffix: generated.codeSuffix,
    });
    if (!issueError) {
      console.log(JSON.stringify({ membershipId, code: generated.code }));
      return;
    }
    if (issueError.code !== "23505") throw new Error(`No se pudo emitir el código (${issueError.code}). Verifica que el actor sea ADMIN activo de esa institución y que la migración esté aplicada.`);
  }
  throw new Error("No se pudo generar un código único. Intenta nuevamente.");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

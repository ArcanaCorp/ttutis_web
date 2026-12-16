// Generación y validación de códigos; también se usa desde el script de emisión.
import { createHash, randomInt } from "node:crypto";
import { AuthError } from "./access.helper.js";

// El formato se valida exactamente: una mayúscula y ocho dígitos. Se utiliza
// aleatoriedad criptográfica, no Math.random, y SHA-256 produce los 64 hex del SQL.
export function validateCredentials(input) {
  if (Object.hasOwn(input, "email")
    || typeof input.code !== "string" || !/^[A-Z][0-9]{8}$/.test(input.code)
    || typeof input.password !== "string" || input.password.length < 1 || input.password.length > 1024) {
    throw new AuthError("INVALID_CREDENTIALS_FORMAT", "Envía un código de una letra mayúscula y ocho dígitos, junto con tu contraseña.", 400);
  }
  return { code: input.code, password: input.password };
}

// El correo identifica una cuenta; el rol ADMIN se comprueba después en servidor.
export function validateEmailCredentials(input) {
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (Object.hasOwn(input, "code") || email.length > 254
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || typeof input.password !== "string" || input.password.length < 1 || input.password.length > 1024) {
    throw new AuthError("INVALID_CREDENTIALS_FORMAT", "Envía un correo válido y tu contraseña.", 400);
  }
  return { email, password: input.password };
}

export function hashCode(code) {
  return createHash("sha256").update(code, "utf8").digest("hex");
}

export function generateMembershipCode() {
  const code = String.fromCharCode(65 + randomInt(26)) + String(randomInt(100_000_000)).padStart(8, "0");
  return { code, codeHash: hashCode(code), codeSuffix: code.slice(-4) };
}

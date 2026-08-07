import { createHash } from "node:crypto";

/**
 * Hash determinístico (SHA-256) usado para armazenar dados sensíveis (ex: CPF)
 * sem guardar o valor em texto puro. Um salt de aplicação evita rainbow tables
 * genéricas de CPF, que tem espaço de busca pequeno.
 */
export function hashSensivel(valor: string): string {
  const salt = process.env.HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${valor}`).digest("hex");
}

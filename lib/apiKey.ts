import { timingSafeEqual } from "node:crypto";

export function validarApiKey(chaveRecebida: string | null): boolean {
  const chaveEsperada = process.env.LEADS_API_KEY;

  if (!chaveEsperada || !chaveRecebida) return false;

  const bufferRecebido = Buffer.from(chaveRecebida);
  const bufferEsperado = Buffer.from(chaveEsperada);

  if (bufferRecebido.length !== bufferEsperado.length) return false;

  return timingSafeEqual(bufferRecebido, bufferEsperado);
}

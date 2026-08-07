/**
 * Normaliza um número de WhatsApp para E.164 (ex: 5512999999999).
 * Aceita entradas com ou sem "+", espaços, parênteses ou traços.
 */
export function normalizarWhatsapp(whatsapp: string): string | null {
  const digitos = whatsapp.replace(/[^\d]/g, "");

  if (digitos.length < 10 || digitos.length > 15) return null;

  return digitos;
}

export function validarWhatsapp(whatsapp: string): boolean {
  return normalizarWhatsapp(whatsapp) !== null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

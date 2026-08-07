export function validarNomeCompleto(nome: string): boolean {
  const palavras = nome.trim().split(/\s+/).filter(Boolean);
  return palavras.length >= 2;
}

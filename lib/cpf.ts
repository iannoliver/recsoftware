export function limparCpf(cpf: string): string {
  return cpf.replace(/\D/g, "");
}

export function validarCpf(cpf: string): boolean {
  const digitos = limparCpf(cpf);

  if (digitos.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digitos)) return false;

  const calcularDigito = (base: string): number => {
    let soma = 0;
    let peso = base.length + 1;
    for (const char of base) {
      soma += Number(char) * peso;
      peso -= 1;
    }
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };

  const primeiroDigito = calcularDigito(digitos.slice(0, 9));
  const segundoDigito = calcularDigito(digitos.slice(0, 10));

  return (
    primeiroDigito === Number(digitos[9]) &&
    segundoDigito === Number(digitos[10])
  );
}

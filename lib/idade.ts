export const IDADE_MINIMA = 16;

export function parseDataNascimento(data: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return null;

  const [ano, mes, dia] = data.split("-").map(Number);
  const date = new Date(Date.UTC(ano, mes - 1, dia));

  if (
    date.getUTCFullYear() !== ano ||
    date.getUTCMonth() !== mes - 1 ||
    date.getUTCDate() !== dia
  ) {
    return null;
  }

  return date;
}

export function calcularIdade(dataNascimento: Date, hoje: Date = new Date()): number {
  let idade = hoje.getUTCFullYear() - dataNascimento.getUTCFullYear();
  const mesAtual = hoje.getUTCMonth();
  const diaAtual = hoje.getUTCDate();
  const mesNascimento = dataNascimento.getUTCMonth();
  const diaNascimento = dataNascimento.getUTCDate();

  if (
    mesAtual < mesNascimento ||
    (mesAtual === mesNascimento && diaAtual < diaNascimento)
  ) {
    idade -= 1;
  }

  return idade;
}

export function validarDataNascimento(
  data: string,
  hoje: Date = new Date()
): { valido: boolean; erro?: string } {
  const date = parseDataNascimento(data);

  if (!date) {
    return { valido: false, erro: "Data de nascimento inválida" };
  }

  if (date.getTime() > hoje.getTime()) {
    return { valido: false, erro: "Data de nascimento não pode ser futura" };
  }

  const idade = calcularIdade(date, hoje);

  if (idade < IDADE_MINIMA) {
    return {
      valido: false,
      erro: `Idade mínima é de ${IDADE_MINIMA} anos`,
    };
  }

  return { valido: true };
}

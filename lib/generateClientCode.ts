const PREFIXO = "CLT";
const TAMANHO_SUFIXO = 6;
const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const MAX_TENTATIVAS = 10;

function gerarSufixo(): string {
  let sufixo = "";
  for (let i = 0; i < TAMANHO_SUFIXO; i++) {
    sufixo += ALFABETO[Math.floor(Math.random() * ALFABETO.length)];
  }
  return sufixo;
}

export function gerarCodigoCliente(): string {
  return `${PREFIXO}-${gerarSufixo()}`;
}

/**
 * Gera um código de cliente único, verificando colisão via `existeCodigo`
 * (tipicamente uma consulta ao banco). Tenta algumas vezes antes de desistir.
 */
export async function gerarCodigoClienteUnico(
  existeCodigo: (codigo: string) => Promise<boolean>
): Promise<string> {
  for (let tentativa = 0; tentativa < MAX_TENTATIVAS; tentativa++) {
    const codigo = gerarCodigoCliente();
    if (!(await existeCodigo(codigo))) {
      return codigo;
    }
  }

  throw new Error("Não foi possível gerar um código de cliente único");
}

/**
 * Rate limiting simples em memória (janela fixa), por chave (IP ou API key).
 * Suficiente para uma única instância; em ambiente serverless com múltiplas
 * instâncias, considere substituir por um backend compartilhado (ex: Redis).
 */

const JANELA_MS = 60_000;
const LIMITE_REQUISICOES = 20;

interface Contador {
  quantidade: number;
  inicioJanela: number;
}

const contadores = new Map<string, Contador>();

export function verificarRateLimit(chave: string): boolean {
  const agora = Date.now();
  const contador = contadores.get(chave);

  if (!contador || agora - contador.inicioJanela >= JANELA_MS) {
    contadores.set(chave, { quantidade: 1, inicioJanela: agora });
    return true;
  }

  if (contador.quantidade >= LIMITE_REQUISICOES) {
    return false;
  }

  contador.quantidade += 1;
  return true;
}

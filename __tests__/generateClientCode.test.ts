import { describe, expect, it, vi } from "vitest";
import {
  gerarCodigoCliente,
  gerarCodigoClienteUnico,
} from "@/lib/generateClientCode";

describe("gerarCodigoCliente", () => {
  it("gera código no formato CLT-XXXXXX", () => {
    const codigo = gerarCodigoCliente();
    expect(codigo).toMatch(/^CLT-[A-Z0-9]{6}$/);
  });

  it("gera códigos distintos em chamadas sucessivas (probabilístico)", () => {
    const codigos = new Set(Array.from({ length: 20 }, gerarCodigoCliente));
    expect(codigos.size).toBeGreaterThan(1);
  });
});

describe("gerarCodigoClienteUnico", () => {
  it("retorna o primeiro código gerado se não houver colisão", async () => {
    const existeCodigo = vi.fn().mockResolvedValue(false);
    const codigo = await gerarCodigoClienteUnico(existeCodigo);

    expect(codigo).toMatch(/^CLT-[A-Z0-9]{6}$/);
    expect(existeCodigo).toHaveBeenCalledTimes(1);
  });

  it("tenta novamente em caso de colisão", async () => {
    const existeCodigo = vi
      .fn()
      .mockResolvedValueOnce(true)
      .mockResolvedValueOnce(true)
      .mockResolvedValueOnce(false);

    const codigo = await gerarCodigoClienteUnico(existeCodigo);

    expect(codigo).toMatch(/^CLT-[A-Z0-9]{6}$/);
    expect(existeCodigo).toHaveBeenCalledTimes(3);
  });

  it("desiste após o número máximo de tentativas", async () => {
    const existeCodigo = vi.fn().mockResolvedValue(true);

    await expect(gerarCodigoClienteUnico(existeCodigo)).rejects.toThrow();
  });
});

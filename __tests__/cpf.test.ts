import { describe, expect, it } from "vitest";
import { limparCpf, validarCpf } from "@/lib/cpf";

describe("validarCpf", () => {
  it("aceita um CPF válido com máscara", () => {
    expect(validarCpf("529.982.247-25")).toBe(true);
  });

  it("aceita um CPF válido sem máscara", () => {
    expect(validarCpf("52998224725")).toBe(true);
  });

  it("rejeita CPF com dígitos verificadores incorretos", () => {
    expect(validarCpf("529.982.247-26")).toBe(false);
  });

  it("rejeita CPF com todos os dígitos iguais", () => {
    expect(validarCpf("111.111.111-11")).toBe(false);
  });

  it("rejeita CPF com tamanho incorreto", () => {
    expect(validarCpf("123456")).toBe(false);
  });
});

describe("limparCpf", () => {
  it("remove pontuação", () => {
    expect(limparCpf("529.982.247-25")).toBe("52998224725");
  });
});

import { describe, expect, it } from "vitest";
import { validarDataNascimento } from "@/lib/idade";

const HOJE = new Date(Date.UTC(2026, 7, 7)); // 2026-08-07

describe("validarDataNascimento", () => {
  it("aceita quem tem exatamente a idade mínima", () => {
    const resultado = validarDataNascimento("2010-08-07", HOJE);
    expect(resultado.valido).toBe(true);
  });

  it("rejeita quem faz a idade mínima amanhã", () => {
    const resultado = validarDataNascimento("2010-08-08", HOJE);
    expect(resultado.valido).toBe(false);
  });

  it("rejeita menor de idade mínima", () => {
    const resultado = validarDataNascimento("2015-01-01", HOJE);
    expect(resultado.valido).toBe(false);
  });

  it("rejeita data futura", () => {
    const resultado = validarDataNascimento("2027-01-01", HOJE);
    expect(resultado.valido).toBe(false);
  });

  it("rejeita formato inválido", () => {
    const resultado = validarDataNascimento("07/08/2000", HOJE);
    expect(resultado.valido).toBe(false);
  });

  it("rejeita data inexistente", () => {
    const resultado = validarDataNascimento("2000-02-30", HOJE);
    expect(resultado.valido).toBe(false);
  });
});

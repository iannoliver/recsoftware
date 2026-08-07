import { describe, expect, it } from "vitest";
import { normalizarWhatsapp, validarWhatsapp } from "@/lib/whatsapp";

describe("normalizarWhatsapp", () => {
  it("normaliza número com +", () => {
    expect(normalizarWhatsapp("+5512999999999")).toBe("5512999999999");
  });

  it("normaliza número já sem +", () => {
    expect(normalizarWhatsapp("5512999999999")).toBe("5512999999999");
  });

  it("normaliza número com espaços, parênteses e traços", () => {
    expect(normalizarWhatsapp("+55 (12) 99999-9999")).toBe("5512999999999");
  });

  it("retorna null para número curto demais", () => {
    expect(normalizarWhatsapp("123")).toBeNull();
  });

  it("retorna null para número longo demais", () => {
    expect(normalizarWhatsapp("1".repeat(20))).toBeNull();
  });
});

describe("validarWhatsapp", () => {
  it("valida número correto", () => {
    expect(validarWhatsapp("5512999999999")).toBe(true);
  });

  it("invalida número incorreto", () => {
    expect(validarWhatsapp("abc")).toBe(false);
  });
});

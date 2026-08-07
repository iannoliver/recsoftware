import { describe, expect, it, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/leadsRepository", () => ({
  salvarLead: vi.fn(),
}));

const { salvarLead } = await import("@/lib/leadsRepository");
const { POST } = await import("@/app/api/leads/route");

const API_KEY = "chave-de-teste";

function criarRequest(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest("http://localhost/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

const LEAD_VALIDO = {
  nome_completo: "Maria da Silva",
  data_nascimento: "1990-05-10",
  whatsapp: "+55 12 99999-9999",
  email: "maria@example.com",
  cpf: "529.982.247-25",
};

describe("POST /api/leads", () => {
  beforeEach(() => {
    process.env.LEADS_API_KEY = API_KEY;
    vi.mocked(salvarLead).mockReset();
  });

  it("retorna 401 sem API key válida", async () => {
    const request = criarRequest(LEAD_VALIDO, { "x-api-key": "errada" });
    const response = await POST(request);

    expect(response.status).toBe(401);
  });

  it("retorna 201 e o código do lead em caso de sucesso", async () => {
    vi.mocked(salvarLead).mockResolvedValue("CLT-8F2A91");

    const request = criarRequest(LEAD_VALIDO, { "x-api-key": API_KEY });
    const response = await POST(request);
    const json = await response.json();

    expect(response.status).toBe(201);
    expect(json).toEqual({ codigo: "CLT-8F2A91", status: "criado" });
  });

  it("retorna 400 com erros por campo quando os dados são inválidos", async () => {
    const request = criarRequest(
      {
        nome_completo: "Maria",
        data_nascimento: "2020-01-01",
        whatsapp: "123",
        email: "invalido",
        cpf: "111.111.111-11",
      },
      { "x-api-key": API_KEY }
    );
    const response = await POST(request);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.status).toBe("erro");
    expect(json.erros).toHaveProperty("nome_completo");
    expect(json.erros).toHaveProperty("data_nascimento");
    expect(json.erros).toHaveProperty("whatsapp");
    expect(json.erros).toHaveProperty("email");
    expect(json.erros).toHaveProperty("cpf");
    expect(salvarLead).not.toHaveBeenCalled();
  });

  it("retorna 500 genérico quando a persistência falha", async () => {
    vi.mocked(salvarLead).mockRejectedValue(new Error("erro interno com detalhes sensíveis"));

    const request = criarRequest(LEAD_VALIDO, { "x-api-key": API_KEY });
    const response = await POST(request);
    const json = await response.json();

    expect(response.status).toBe(500);
    expect(json.erros.geral).not.toMatch(/sensíveis/);
  });
});

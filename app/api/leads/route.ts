import { NextRequest, NextResponse } from "next/server";
import { validarApiKey } from "@/lib/apiKey";
import { verificarRateLimit } from "@/lib/rateLimit";
import { validarLead } from "@/lib/leadValidation";
import { salvarLead } from "@/lib/leadsRepository";

function obterIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() ?? "desconhecido";
}

export async function POST(request: NextRequest) {
  const apiKey = request.headers.get("x-api-key");

  if (!validarApiKey(apiKey)) {
    return NextResponse.json(
      { status: "erro", erros: { geral: "Não autorizado" } },
      { status: 401 }
    );
  }

  const chaveRateLimit = apiKey ?? obterIp(request);
  if (!verificarRateLimit(chaveRateLimit)) {
    return NextResponse.json(
      { status: "erro", erros: { geral: "Muitas requisições. Tente novamente em instantes." } },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { status: "erro", erros: { geral: "Corpo da requisição inválido" } },
      { status: 400 }
    );
  }

  const resultado = validarLead(body as Record<string, unknown>);

  if (!resultado.valido || !resultado.dados) {
    return NextResponse.json(
      { status: "erro", erros: resultado.erros },
      { status: 400 }
    );
  }

  try {
    const codigo = await salvarLead(resultado.dados);
    return NextResponse.json(
      { codigo, status: "criado" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { status: "erro", erros: { geral: "Erro interno. Tente novamente mais tarde." } },
      { status: 500 }
    );
  }
}

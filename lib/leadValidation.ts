import { validarNomeCompleto } from "./nome";
import { validarDataNascimento } from "./idade";
import { normalizarWhatsapp } from "./whatsapp";
import { validarEmail } from "./email";
import { limparCpf, validarCpf } from "./cpf";

export interface LeadInput {
  nome_completo?: unknown;
  data_nascimento?: unknown;
  whatsapp?: unknown;
  email?: unknown;
  cpf?: unknown;
}

export interface DadosLeadValidados {
  nomeCompleto: string;
  dataNascimento: string;
  whatsapp: string;
  email: string;
  cpf: string;
}

export type ErrosValidacao = Record<string, string>;

export interface ResultadoValidacao {
  valido: boolean;
  dados?: DadosLeadValidados;
  erros: ErrosValidacao;
}

function ehString(valor: unknown): valor is string {
  return typeof valor === "string" && valor.trim().length > 0;
}

export function validarLead(input: LeadInput): ResultadoValidacao {
  const erros: ErrosValidacao = {};

  if (!ehString(input.nome_completo)) {
    erros.nome_completo = "Nome completo é obrigatório";
  } else if (!validarNomeCompleto(input.nome_completo)) {
    erros.nome_completo = "Informe o nome completo (mínimo 2 palavras)";
  }

  if (!ehString(input.data_nascimento)) {
    erros.data_nascimento = "Data de nascimento é obrigatória";
  } else {
    const resultado = validarDataNascimento(input.data_nascimento);
    if (!resultado.valido) {
      erros.data_nascimento = resultado.erro ?? "Data de nascimento inválida";
    }
  }

  let whatsappNormalizado: string | null = null;
  if (!ehString(input.whatsapp)) {
    erros.whatsapp = "WhatsApp é obrigatório";
  } else {
    whatsappNormalizado = normalizarWhatsapp(input.whatsapp);
    if (!whatsappNormalizado) {
      erros.whatsapp = "WhatsApp inválido";
    }
  }

  if (!ehString(input.email)) {
    erros.email = "E-mail é obrigatório";
  } else if (!validarEmail(input.email)) {
    erros.email = "E-mail inválido";
  }

  let cpfLimpo: string | null = null;
  if (!ehString(input.cpf)) {
    erros.cpf = "CPF é obrigatório";
  } else {
    cpfLimpo = limparCpf(input.cpf);
    if (!validarCpf(input.cpf)) {
      erros.cpf = "CPF inválido";
    }
  }

  if (Object.keys(erros).length > 0) {
    return { valido: false, erros };
  }

  return {
    valido: true,
    erros: {},
    dados: {
      nomeCompleto: (input.nome_completo as string).trim(),
      dataNascimento: input.data_nascimento as string,
      whatsapp: whatsappNormalizado as string,
      email: (input.email as string).trim(),
      cpf: cpfLimpo as string,
    },
  };
}

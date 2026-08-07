import { getSupabaseClient } from "./supabaseClient";
import { gerarCodigoClienteUnico } from "./generateClientCode";
import { hashSensivel } from "./hash";

export interface DadosLead {
  nomeCompleto: string;
  dataNascimento: string;
  whatsapp: string;
  email: string;
  cpf: string;
}

async function codigoJaExiste(codigo: string): Promise<boolean> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from("leads")
    .select("id")
    .eq("codigo_cliente", codigo)
    .maybeSingle();

  if (error) {
    throw new Error("Falha ao verificar código de cliente");
  }

  return data !== null;
}

/**
 * Persiste o lead e retorna o código de cliente gerado.
 * O CPF nunca é armazenado em texto puro — apenas seu hash.
 */
export async function salvarLead(dados: DadosLead): Promise<string> {
  const supabase = getSupabaseClient();
  const codigoCliente = await gerarCodigoClienteUnico(codigoJaExiste);

  const { error } = await supabase.from("leads").insert({
    nome_completo: dados.nomeCompleto,
    data_nascimento: dados.dataNascimento,
    whatsapp: dados.whatsapp,
    email: dados.email,
    cpf_hash: hashSensivel(dados.cpf),
    codigo_cliente: codigoCliente,
  });

  if (error) {
    throw new Error("Falha ao salvar lead");
  }

  return codigoCliente;
}

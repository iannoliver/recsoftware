create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  nome_completo text not null,
  data_nascimento date not null,
  whatsapp text not null,
  email text not null,
  cpf_hash text not null,
  codigo_cliente text not null unique,
  created_at timestamptz not null default now()
);

create index if not exists leads_cpf_hash_idx on public.leads (cpf_hash);
create index if not exists leads_codigo_cliente_idx on public.leads (codigo_cliente);

alter table public.leads enable row level security;

-- Apenas a service role (usada pelo backend) pode ler/escrever.
-- Nenhuma policy é criada para roles anon/authenticated.

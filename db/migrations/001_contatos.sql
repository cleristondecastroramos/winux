-- Winux Tecnologia — tabela de contatos do formulário do site.
-- Pode ser executado no SQL Editor do Neon ou com: npm run db:migrate
-- gen_random_uuid() é nativo no PostgreSQL 13+ (o Neon usa 16/17).

CREATE TABLE IF NOT EXISTS contatos (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome         text        NOT NULL CHECK (char_length(nome) BETWEEN 2 AND 120),
  email        text        NOT NULL CHECK (char_length(email) BETWEEN 5 AND 160),
  telefone     text        NOT NULL CHECK (telefone ~ '^[0-9]{10,11}$'),
  assunto      text        NOT NULL CHECK (assunto IN ('duvida', 'interesse_ecpf', 'interesse_ecnpj', 'outro')),
  mensagem     text        NOT NULL CHECK (char_length(mensagem) BETWEEN 10 AND 2000),
  aceite_lgpd  boolean     NOT NULL CHECK (aceite_lgpd = true),
  ip_hash      text        NOT NULL CHECK (char_length(ip_hash) = 64),
  criado_em    timestamptz NOT NULL DEFAULT now(),
  lido         boolean     NOT NULL DEFAULT false
);

-- Listagem do painel (mais recentes primeiro)
CREATE INDEX IF NOT EXISTS contatos_criado_em_idx ON contatos (criado_em DESC);

-- Limite de envios por IP (consulta por ip_hash nos últimos minutos)
CREATE INDEX IF NOT EXISTS contatos_ip_hash_criado_em_idx ON contatos (ip_hash, criado_em DESC);

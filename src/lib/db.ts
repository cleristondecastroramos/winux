import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Cliente do Neon (HTTP). Este módulo é "server-only": se algum
 * componente de cliente tentar importá-lo, o build falha.
 */
let cached: NeonQueryFunction<false, false> | null = null;

export class DbConfigError extends Error {
  constructor() {
    super("DATABASE_URL não configurada");
  }
}

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new DbConfigError();
  cached ??= neon(url);
  return cached;
}

export class DbTimeoutError extends Error {
  constructor() {
    super("Tempo esgotado ao falar com o banco");
  }
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new DbTimeoutError()), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}

/**
 * Executa uma consulta com timeout e uma nova tentativa automática.
 * No plano gratuito o compute do Neon "dorme" por inatividade e a
 * primeira consulta pode demorar alguns segundos para acordá-lo.
 */
export async function runQuery<T>(fn: () => Promise<T>, { timeoutMs = 9000, retries = 1 } = {}): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await withTimeout(fn(), timeoutMs);
    } catch (err) {
      lastError = err;
      if (err instanceof DbConfigError) throw err;
      if (attempt < retries) await new Promise((r) => setTimeout(r, 800));
    }
  }
  throw lastError;
}

export type Contato = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
  criado_em: string;
  lido: boolean;
};

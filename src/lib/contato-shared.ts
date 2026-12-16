/**
 * Regras do formulário sem dependências (vai para o navegador).
 * O servidor revalida tudo com Zod em contato-schema.ts.
 */
export const ASSUNTOS = {
  duvida: "Dúvida",
  interesse_ecpf: "Quero um e-CPF",
  interesse_ecnpj: "Quero um e-CNPJ",
  outro: "Outro assunto",
} as const;

export type Assunto = keyof typeof ASSUNTOS;

export const onlyDigits = (v: string) => v.replace(/\D/g, "");

export const MSG = {
  nome: "Informe seu nome.",
  email: "Informe um e-mail válido.",
  telefone: "Informe um WhatsApp válido com DDD.",
  assunto: "Escolha um assunto.",
  mensagem: "Escreva uma mensagem com pelo menos 10 caracteres.",
  mensagemMax: "Mensagem muito longa (máx. 2000 caracteres).",
  aceite_lgpd: "É preciso aceitar a Política de Privacidade.",
} as const;

/** Validação leve para o navegador (mesmas regras do servidor). */
export function validateContato(d: {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
  aceite_lgpd: boolean;
}) {
  const e: Record<string, string> = {};
  const nome = d.nome.trim();
  if (nome.length < 2 || nome.length > 120) e.nome = MSG.nome;
  const email = d.email.trim();
  if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = MSG.email;
  const tel = onlyDigits(d.telefone);
  if (tel.length !== 10 && tel.length !== 11) e.telefone = MSG.telefone;
  if (!(d.assunto in ASSUNTOS)) e.assunto = MSG.assunto;
  const msg = d.mensagem.trim();
  if (msg.length < 10) e.mensagem = MSG.mensagem;
  else if (msg.length > 2000) e.mensagem = MSG.mensagemMax;
  if (d.aceite_lgpd !== true) e.aceite_lgpd = MSG.aceite_lgpd;
  return e;
}

/** Máscara de WhatsApp: (86) 99999-9999 ou (86) 9999-9999 */
export function maskPhone(value: string) {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

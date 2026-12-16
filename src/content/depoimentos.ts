/**
 * Depoimentos de clientes. Não há depoimentos publicados no Instagram,
 * então a lista está vazia e a seção fica OCULTA automaticamente.
 * Para exibir, adicione itens reais (com autorização do cliente), ex.:
 *   { nome: "Nome do cliente", contexto: "MEI — Teresina/PI", texto: "..." },
 */
export type Depoimento = { nome: string; contexto?: string; texto: string };

export const depoimentos: Depoimento[] = [];

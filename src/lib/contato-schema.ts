import { z } from "zod";
import { ASSUNTOS, MSG, onlyDigits, type Assunto } from "./contato-shared";

export { ASSUNTOS, maskPhone, onlyDigits, type Assunto } from "./contato-shared";

/** Validação do servidor (Zod). O servidor nunca confia no cliente. */
export const contatoSchema = z.object({
  nome: z.string().trim().min(2, { error: MSG.nome }).max(120, { error: "Nome muito longo." }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(160, { error: "E-mail muito longo." })
    .pipe(z.email({ error: MSG.email })),
  telefone: z
    .string()
    .transform(onlyDigits)
    .refine((v) => v.length === 10 || v.length === 11, { error: MSG.telefone }),
  assunto: z.enum(Object.keys(ASSUNTOS) as [Assunto, ...Assunto[]], { error: MSG.assunto }),
  mensagem: z.string().trim().min(10, { error: MSG.mensagem }).max(2000, { error: MSG.mensagemMax }),
  aceite_lgpd: z.literal(true, { error: MSG.aceite_lgpd }),
});

export type ContatoData = z.output<typeof contatoSchema>;

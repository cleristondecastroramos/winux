import { FileCheck2, Headset, MessageCircle, ListChecks } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const passos = [
  {
    icon: MessageCircle,
    titulo: "Fale com a gente",
    texto: "Chame no WhatsApp ou envie o formulário. O atendimento é rápido e direto com a nossa equipe.",
  },
  {
    icon: ListChecks,
    titulo: "Escolha o certificado",
    texto: "Ajudamos você a escolher entre e-CPF ou e-CNPJ, A1, A3 ou em Nuvem, e explicamos o passo a passo e os documentos necessários.",
  },
  {
    icon: FileCheck2,
    titulo: "Validação e emissão",
    texto: "Validação online, de onde você estiver, ou presencial. A emissão acontece em até 24h.",
  },
  {
    icon: Headset,
    titulo: "Suporte pós-emissão",
    texto: "Seguimos com você depois da emissão: tire dúvidas de uso e conte com a gente na hora de renovar.",
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="relative bg-bg-alt py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="como-title"
          eyebrow="Como funciona"
          title="Do primeiro contato ao certificado funcionando"
          description="Um processo simples, explicado em cada etapa — sem burocracia."
        />

        <div className="relative mt-16">
          {/* Linha que conecta os passos (desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-8 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-primary-600/0 via-primary-600/40 to-primary-600/0 lg:block"
          />
          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {passos.map((p, i) => (
            <li key={p.titulo} className="relative">
              <Reveal delay={i * 0.08} className="flex h-full flex-col items-center text-center">
                <span className="relative grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-primary-600 to-cyan-brand text-white shadow-lg shadow-primary-600/30">
                  <p.icon className="size-7" aria-hidden="true" />
                  <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-gold font-display text-sm font-bold text-night ring-4 ring-bg-alt">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 max-w-xs text-muted">{p.texto}</p>
              </Reveal>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

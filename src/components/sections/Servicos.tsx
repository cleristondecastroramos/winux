import { Building2, Check, Cloud, HardDrive, RefreshCw, Usb, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/icons";
import { whatsappLink } from "@/lib/site";

type Servico = {
  icon: LucideIcon;
  nome: string;
  resumo: string;
  paraQuem: string;
  usos: string[];
  cta: string;
  accent: string;
};

// Usos citados nas postagens do Instagram da Winux.
const servicos: Servico[] = [
  {
    icon: UserRound,
    nome: "e-CPF",
    resumo: "O certificado digital da pessoa física.",
    paraQuem: "Profissionais liberais, médicos, dentistas, enfermeiros, engenheiros e qualquer pessoa que queira resolver tudo online.",
    usos: [
      "Assinar documentos e contratos com validade jurídica",
      "Acessar o e-CAC e serviços do governo",
      "Assinar laudos, ARTs e documentos técnicos",
      "Receitas digitais e prontuário eletrônico (PEP)",
    ],
    cta: "Olá! Tenho interesse em emitir um e-CPF.",
    accent: "from-primary-600 to-cyan-brand",
  },
  {
    icon: Building2,
    nome: "e-CNPJ",
    resumo: "O certificado digital da sua empresa.",
    paraQuem: "Empresas de todos os portes, MEI e empreendedores que precisam cumprir obrigações fiscais sem burocracia.",
    usos: [
      "Emitir Notas Fiscais Eletrônicas (NF-e)",
      "Enviar a Declaração Anual do MEI (DASN-SIMEI)",
      "Acessar sistemas e cumprir obrigações da empresa",
      "Assinar contratos sem papelada",
    ],
    cta: "Olá! Tenho interesse em emitir um e-CNPJ.",
    accent: "from-gold to-orange-500",
  },
];

type Tipo = { icon: LucideIcon; nome: string; texto: string; detalhes: string[]; destaque?: boolean };

const tipos: Tipo[] = [
  {
    icon: HardDrive,
    nome: "A1",
    texto: "Gerado e guardado direto no computador. Prático para quem usa sempre a mesma máquina e sistemas emissores de nota.",
    detalhes: ["1 ano de validade", "Guardado no computador", "Ideal para emissores de nota"],
  },
  {
    icon: Usb,
    nome: "A3",
    texto: "Guardado em token ou smart card. Você leva com você e usa em diferentes computadores.",
    detalhes: ["2 anos de validade", "Token ou smart card", "Use em vários computadores"],
  },
  {
    icon: Cloud,
    nome: "em Nuvem",
    texto: "Guardado em servidor seguro, com acesso de qualquer dispositivo. Sem token, sem cartão e sem instalação de mídia.",
    detalhes: ["2 anos de validade", "Servidor seguro", "Qualquer dispositivo", "Sem token"],
    destaque: true,
  },
];

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title="Certificado digital para você e para a sua empresa"
          description="Emissão e renovação de e-CPF e e-CNPJ, nos tipos A1, A3 e em Nuvem, com atendimento rápido e explicação de cada passo."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {servicos.map((s, i) => (
            <Reveal key={s.nome} delay={i * 0.08}>
              <article className="glass group relative h-full overflow-hidden rounded-3xl p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
                <div
                  aria-hidden="true"
                  className={`absolute -top-20 -right-20 size-56 rounded-full bg-gradient-to-br ${s.accent} opacity-15 blur-2xl transition group-hover:opacity-25`}
                />
                <div className="flex items-center gap-4">
                  <span className={`grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${s.accent} text-white shadow-lg`}>
                    <s.icon className="size-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{s.nome}</h3>
                    <p className="text-muted">{s.resumo}</p>
                  </div>
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-cyan-ink dark:text-cyan-300">Para quem é</p>
                <p className="mt-2 text-fg/90">{s.paraQuem}</p>

                <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-cyan-ink dark:text-cyan-300">Para que serve</p>
                <ul className="mt-3 space-y-2.5">
                  {s.usos.map((u) => (
                    <li key={u} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(s.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-link underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon className="size-4" />
                  Quero meu {s.nome}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Tipos de certificado: A1, A3, Nuvem + renovação */}
        <h3 className="mt-16 text-center font-display text-2xl font-bold">Escolha o tipo ideal para a sua rotina</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tipos.map((t, i) => (
            <Reveal key={t.nome} delay={i * 0.06}>
              <div
                className={`glass relative flex h-full flex-col rounded-3xl p-6 ${
                  t.destaque ? "ring-2 ring-cyan-brand/60 shadow-lg shadow-cyan-brand/10" : ""
                }`}
              >
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-2xl ${
                    t.destaque
                      ? "bg-gradient-to-br from-cyan-brand to-primary-600 text-white"
                      : "bg-primary-600/10 text-primary-600 dark:bg-primary-400/15 dark:text-primary-300"
                  }`}
                >
                  <t.icon className="size-6" aria-hidden="true" />
                </span>
                <h4 className="mt-4 font-display text-lg font-bold">Certificado {t.nome}</h4>
                <p className="mt-1 text-sm text-muted">{t.texto}</p>
                <ul className="mt-auto flex flex-col items-start gap-2 pt-5" aria-label={`Detalhes do certificado ${t.nome}`}>
                  {t.detalhes.map((d) => (
                    <li
                      key={d}
                      className="inline-flex items-center gap-1 rounded-full bg-cyan-brand/10 px-2.5 py-1 text-xs font-semibold text-cyan-ink dark:text-cyan-300"
                    >
                      <Check className="size-3.5" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.18}>
            <div className="flex h-full flex-col rounded-3xl bg-gradient-to-br from-primary-700 to-primary-900 p-6 text-white shadow-lg">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 text-gold">
                <RefreshCw className="size-6" aria-hidden="true" />
              </span>
              <h4 className="mt-4 font-display text-lg font-bold">Renovação</h4>
              <p className="mt-1 text-sm text-white/80">
                Certificado perto de vencer? Renove com a gente e evite imprevistos na sua rotina.
                </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

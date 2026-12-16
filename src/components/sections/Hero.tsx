import Image from "next/image";
import { ArrowRight, BadgeCheck, Clock, Globe, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "../ui/icons";
import { btn } from "../ui/buttons";
import { whatsappLink } from "@/lib/site";

const highlights = [
  { icon: Clock, label: "Emissão em até 24h" },
  { icon: MonitorSmartphone, label: "Online ou presencial" },
  { icon: Globe, label: "Atendimento em todo o Brasil" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28"
    >
      {/* Fundo: grade + brilhos dourado e ciano (referência à logo) */}
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 -z-10 size-[32rem] animate-glow rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 -right-40 -z-10 size-[36rem] animate-glow rounded-full bg-cyan-brand/20 blur-3xl [animation-delay:-3s]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-night"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/85 backdrop-blur">
              <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
              Certificado digital em Teresina e em todo o Brasil
            </p>
          </div>

          <div>
            <h1
              id="hero-title"
              className="mt-6 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Seu certificado digital <span className="text-gold-gradient">rápido</span>, com suporte{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-primary-300 bg-clip-text text-transparent">
                do início ao fim
              </span>
              .
            </h1>
          </div>

          <div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 text-pretty">
              Emissão e renovação de <strong className="text-white">e-CPF</strong> e{" "}
              <strong className="text-white">e-CNPJ</strong> (A1, A3 e em Nuvem), online ou presencial, com atendimento direto
              pelo WhatsApp e acompanhamento em cada etapa.
            </p>
          </div>

          <div className="fade-up [animation-delay:150ms]">
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn.gold}>
                <WhatsAppIcon className="size-5" />
                Solicitar certificado
              </a>
              <a href="#faq" className={btn.ghostDark}>
                Tirar dúvidas
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="fade-up [animation-delay:200ms]">
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-4 text-cyan-300" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Logo original em destaque, com o brilho dourado e ciano da própria marca */}
        <div className="fade-up relative mx-auto w-full max-w-xl [animation-delay:150ms]">
          <BrandShowcase />
        </div>
      </div>
    </section>
  );
}

function BrandShowcase() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute inset-x-6 top-1/2 h-2/3 -translate-y-1/2 rounded-full bg-gradient-to-r from-gold/35 via-white/5 to-cyan-brand/35 blur-3xl" />
      <Image
        src="/images/logo-winux.png"
        alt="Logo da Winux Tecnologia"
        width={880}
        height={507}
        priority
        sizes="(min-width: 1024px) 560px, calc(100vw - 40px)"
        quality={60}
        className="relative w-full animate-float"
      />
      <ul className="relative mt-6 flex flex-wrap justify-center gap-2.5 text-sm" aria-label="Certificados disponíveis">
        {["e-CPF", "e-CNPJ", "A1 e A3", "Em Nuvem", "Renovação"].map((t) => (
          <li key={t} className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-white/85 backdrop-blur">
            <BadgeCheck className="size-4 text-cyan-300" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

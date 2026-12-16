import { Briefcase, Headset, Lock, Plane, Stethoscope, HardHat, Zap, Laptop } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const diferenciais = [
  { icon: Zap, titulo: "Atendimento rápido", texto: "Resposta ágil pelo WhatsApp e emissão em até 24h." },
  { icon: Headset, titulo: "Suporte do início ao fim", texto: "Acompanhamos você da escolha do certificado ao uso no dia a dia." },
  { icon: Lock, titulo: "Segurança", texto: "Proteção dos seus dados e das suas operações, com assinaturas de validade jurídica." },
  { icon: Laptop, titulo: "Praticidade", texto: "Emissão online ou presencial, com atendimento em todo o Brasil." },
];

// Públicos citados nas postagens da Winux
const publicos = [
  { icon: Briefcase, titulo: "MEI e empreendedores", texto: "Notas fiscais, DASN-SIMEI e menos burocracia na rotina." },
  { icon: Stethoscope, titulo: "Profissionais da saúde", texto: "Receitas digitais, laudos e acesso ao prontuário eletrônico." },
  { icon: HardHat, titulo: "Engenheiros", texto: "ARTs, laudos e contratos assinados sem imprimir nada." },
  { icon: Plane, titulo: "Quem está fora da cidade", texto: "Resolva tudo online, de onde estiver." },
];

export function Diferenciais() {
  return (
    <section id="diferenciais" aria-labelledby="dif-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="dif-title"
          eyebrow="Por que a Winux"
          title="Menos burocracia, mais tempo para o que importa"
          description="Atendimento próximo, explicação clara e suporte de verdade, antes e depois da emissão."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciais.map((d, i) => (
            <Reveal key={d.titulo} delay={i * 0.06}>
              <div className="glass group h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-2xl bg-gold/15 text-gold-ink ring-1 ring-gold/30 transition group-hover:bg-gold group-hover:text-night dark:text-gold">
                  <d.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{d.titulo}</h3>
                <p className="mt-2 text-muted">{d.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Para quem */}
        <Reveal className="mt-16">
          <div className="relative overflow-hidden rounded-[2rem] bg-night p-8 text-white sm:p-12">
            <div aria-hidden="true" className="bg-grid absolute inset-0" />
            <div aria-hidden="true" className="absolute -right-24 -bottom-24 size-80 rounded-full bg-cyan-brand/25 blur-3xl" />
            <div className="relative">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Para quem é o <span className="text-gold-gradient">certificado digital</span>?
              </h3>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {publicos.map((p) => (
                  <li key={p.titulo} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur">
                    <p.icon className="size-6 text-cyan-300" aria-hidden="true" />
                    <p className="mt-3 font-semibold">{p.titulo}</p>
                    <p className="mt-1 text-sm text-white/70">{p.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Quote } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { depoimentos } from "@/content/depoimentos";

/** Fica oculta enquanto não houver depoimentos reais em src/content/depoimentos.ts. */
export function Depoimentos() {
  if (depoimentos.length === 0) return null;

  return (
    <section id="depoimentos" aria-labelledby="dep-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="dep-title" eyebrow="Depoimentos" title="Quem já emitiu com a Winux" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {depoimentos.map((d, i) => (
            <Reveal key={d.nome + i} delay={i * 0.06}>
              <figure className="glass h-full rounded-3xl p-7">
                <Quote className="size-8 text-gold" aria-hidden="true" />
                <blockquote className="mt-4 text-fg/90">“{d.texto}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{d.nome}</span>
                  {d.contexto && <span className="text-muted"> — {d.contexto}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

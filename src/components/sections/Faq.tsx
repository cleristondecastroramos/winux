import { ChevronDown } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/icons";
import { btn } from "../ui/buttons";
import { faq } from "@/content/faq";
import { whatsappLink } from "@/lib/site";

/** Acordeão com <details>: acessível por teclado e funciona sem JavaScript. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-bg-alt py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          id="faq-title"
          eyebrow="Perguntas frequentes"
          title="Tire suas dúvidas sobre certificado digital"
        />

        <Reveal className="mt-12">
          <div className="space-y-3">
            {faq.map((item, i) => (
              <details
                key={item.q}
                name="faq"
                open={i === 0}
                className="glass group rounded-2xl px-6 py-1 transition open:shadow-lg"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-display text-base font-semibold sm:text-lg">
                  {item.q}
                  <ChevronDown
                    className="size-5 shrink-0 text-primary-600 transition-transform duration-300 group-open:rotate-180 dark:text-primary-300"
                    aria-hidden="true"
                  />
                </summary>
                <p className="pb-5 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <p className="text-muted">Não encontrou sua resposta?</p>
          <a
            href={whatsappLink("Olá! Tenho uma dúvida sobre certificado digital.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.primary} mt-4`}
          >
            <WhatsAppIcon className="size-5" />
            Pergunte no WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}

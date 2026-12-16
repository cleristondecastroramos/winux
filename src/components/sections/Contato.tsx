import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../ContactForm";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "../ui/icons";
import { btn } from "../ui/buttons";
import { mapsLink, site, whatsappLink } from "@/lib/site";

export function Contato() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="contato-title"
          eyebrow="Contato"
          title="Vamos emitir o seu certificado?"
          description="Chame no WhatsApp para um atendimento mais rápido ou deixe sua mensagem que retornamos."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          {/* Canais */}
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl bg-night p-8 text-white">
              <div aria-hidden="true" className="absolute -top-24 -left-24 size-72 rounded-full bg-gold/20 blur-3xl" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold">Atendimento rápido</h3>
                <p className="mt-2 text-white/70">Respondemos pelo WhatsApp e explicamos tudo, passo a passo.</p>

                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btn.whatsapp} mt-6 w-full`}>
                  <WhatsAppIcon className="size-5" />
                  Chamar no WhatsApp
                </a>

                <ul className="mt-8 space-y-5 text-sm">
                  <li className="flex gap-3">
                    <Phone className="size-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Telefones</p>
                      {site.phones.map((p) => (
                        <a key={p.tel} href={`tel:${p.tel}`} className="block py-1 text-white/75 hover:text-white">
                          {p.display} · {p.label}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <InstagramIcon className="size-5 shrink-0 text-cyan-300" />
                    <div>
                      <p className="font-semibold text-white">Instagram</p>
                      <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">
                        {site.instagram.handle}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="size-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">E-mail</p>
                      <a href={`mailto:${site.email}`} className="block py-1 text-white/75 hover:text-white">{site.email}</a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="size-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Endereço</p>
                      <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="block py-1 text-white/75 underline-offset-4 hover:text-white hover:underline">
                        {site.address} — {site.city}/{site.state}
                      </a>
                      <p className="text-white/60">Atendimento online em todo o Brasil</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Formulário */}
          <Reveal delay={0.08}>
            <div className="glass relative h-full rounded-3xl p-6 shadow-sm sm:p-9">
              <h3 className="font-display text-xl font-bold">Envie sua mensagem</h3>
              <p className="mt-1 mb-6 text-sm text-muted">Campos com * são obrigatórios.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

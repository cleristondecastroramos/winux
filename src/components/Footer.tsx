import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "./ui/Logo";
import { InstagramIcon, WhatsAppIcon } from "./ui/icons";
import { navLinks, site, whatsappLink } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-night text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Certificado digital e-CPF e e-CNPJ com atendimento rápido e suporte do início ao fim. {site.city} – {site.state}{" "}
            e atendimento em todo o Brasil.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Winux Tecnologia"
              className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Winux Tecnologia"
              className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Navegação</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={`/${l.href}`} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Contato</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-block py-1 hover:text-white">
                  {p.display} <span className="text-white/50">({p.label})</span>
                </a>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{" "}
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {site.address} — {site.city}/{site.state}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs sm:flex-row sm:px-8">
          <p>© {year} Winux Tecnologia. Todos os direitos reservados.</p>
          <Link href="/politica-de-privacidade" className="underline-offset-4 hover:text-white hover:underline">
            Política de Privacidade (LGPD)
          </Link>
        </div>
      </div>
    </footer>
  );
}

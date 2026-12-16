"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./ui/Logo";
import { ThemeToggle } from "./ui/ThemeToggle";
import { WhatsAppIcon } from "./ui/icons";
import { navLinks, whatsappLink } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu com Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-night/85 shadow-lg shadow-black/20 backdrop-blur-xl" : "bg-night"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="/#inicio" className="rounded-xl">
          <Logo priority />
        </a>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={`/${l.href}`}
                  className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a
            href={whatsappLink("Olá! Gostaria de falar com um especialista em certificado digital.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-night shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-gold-soft sm:inline-flex"
          >
            <WhatsAppIcon className="size-4" />
            Falar com especialista
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-white hover:bg-white/10 xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <nav
        id="menu-mobile"
        aria-label="Menu móvel"
        className={`overflow-hidden border-t border-white/10 transition-[max-height] duration-300 xl:hidden ${
          open ? "max-h-[28rem]" : "max-h-0 border-transparent"
        }`}
        hidden={!open}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={`/${l.href}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-white/90 hover:bg-white/10"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={whatsappLink("Olá! Gostaria de falar com um especialista em certificado digital.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-night"
            >
              <WhatsAppIcon className="size-5" />
              Falar com especialista
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

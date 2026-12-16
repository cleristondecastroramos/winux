import { WhatsAppIcon } from "./ui/icons";
import { whatsappLink } from "@/lib/site";

/** Botão flutuante do WhatsApp (canto inferior direito). */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-night shadow-xl shadow-black/25 transition hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.5s]" aria-hidden="true" />
      <WhatsAppIcon className="size-7" />
      <span className="hidden pr-1 text-sm font-semibold sm:group-hover:inline">Fale conosco</span>
    </a>
  );
}

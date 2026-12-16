/** Classes reutilizáveis de botão. */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

export const btn = {
  gold: `${base} bg-gold text-night shadow-lg shadow-gold/25 hover:bg-gold-soft hover:-translate-y-0.5`,
  primary: `${base} bg-primary-600 text-white shadow-lg shadow-primary-600/25 hover:bg-primary-700 hover:-translate-y-0.5`,
  ghostDark: `${base} border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:-translate-y-0.5`,
  whatsapp: `${base} bg-whatsapp text-night shadow-lg shadow-whatsapp/25 hover:brightness-105 hover:-translate-y-0.5`,
};

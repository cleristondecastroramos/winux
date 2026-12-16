/**
 * Dados centrais da empresa. Tudo o que está como [PREENCHER]
 * ainda precisa ser confirmado pelo dono do site.
 */
export const PREENCHER = "[PREENCHER]";

const whatsappNumber = "5586994158484"; // principal: (86) 99415-8484

export const site = {
  name: "Winux Tecnologia",
  shortName: "Winux",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.winuxtecnologia.com.br").replace(/\/$/, ""),
  description:
    "Certificado digital e-CPF e e-CNPJ (A1, A3 e em Nuvem) em Teresina e em todo o Brasil, com atendimento rápido, emissão online ou presencial e suporte do início ao fim.",
  city: "Teresina",
  state: "PI",
  address: "Rua Dr. Arêa Leão, nº 1059 – Nossa Senhora das Graças, CEP 64016-700",
  street: "Rua Dr. Arêa Leão, 1059",
  neighborhood: "Nossa Senhora das Graças",
  cep: "64016-700",
  email: "contato@winuxtecnologia.com.br",
  whatsapp: {
    number: whatsappNumber,
    display: "(86) 99415-8484",
  },
  phones: [
    { display: "(86) 99415-8484", tel: "+5586994158484", label: "WhatsApp principal" },
    { display: "(86) 99959-1555", tel: "+5586999591555", label: "secundário" },
  ],
  instagram: {
    handle: "@winuxtecnologia",
    url: "https://www.instagram.com/winuxtecnologia/",
  },
} as const;

/** Monta o link do WhatsApp com uma mensagem pronta. */
export function whatsappLink(message = "Olá! Vim pelo site e gostaria de emitir meu certificado digital.") {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
] as const;

/** Link do endereço no Google Maps. */
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.street}, ${site.neighborhood}, ${site.city} - ${site.state}`,
)}`;

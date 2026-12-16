import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { themeScript } from "@/components/ui/ThemeToggle";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Certificado Digital em Teresina | e-CPF e e-CNPJ | Winux Tecnologia",
    template: "%s | Winux Tecnologia",
  },
  description: site.description,
  keywords: [
    "certificado digital Teresina",
    "certificado digital Piauí",
    "e-CPF",
    "e-CNPJ",
    "certificado digital A1",
    "certificado digital A3",
    "certificado digital em nuvem",
    "renovação certificado digital",
    "certificado digital MEI",
    "certificado digital online",
    "Winux Tecnologia",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.name,
    title: "Certificado Digital e-CPF e e-CNPJ | Winux Tecnologia",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Certificado Digital e-CPF e e-CNPJ | Winux Tecnologia",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#070b1a",
  width: "device-width",
  initialScale: 1,
};

// Dados estruturados da empresa (LocalBusiness)
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#empresa`,
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  telephone: "+55-86-99415-8484",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.street}, ${site.neighborhood}`,
    postalCode: site.cep,
    addressLocality: site.city,
    addressRegion: site.state,
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Teresina" },
    { "@type": "Country", name: "Brasil" },
  ],
  sameAs: [site.instagram.url],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Certificado digital e-CPF" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Certificado digital e-CNPJ" } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-semibold focus:text-night"
        >
          Pular para o conteúdo
        </a>
        {children}
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}

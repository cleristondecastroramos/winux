import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { Servicos } from "@/components/sections/Servicos";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { Diferenciais } from "@/components/sections/Diferenciais";
import { Faq } from "@/components/sections/Faq";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { Contato } from "@/components/sections/Contato";
import { faq } from "@/content/faq";

export default function Home() {
  // Dados estruturados das perguntas frequentes (rich results)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Servicos />
        <ComoFunciona />
        <Diferenciais />
        <Faq />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PREENCHER, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Winux Tecnologia coleta, usa e protege seus dados pessoais, conforme a LGPD (Lei nº 13.709/2018).",
  alternates: { canonical: "/politica-de-privacidade" },
};

// Modelo de política. Recomenda-se revisão por um profissional antes de publicar.
const atualizadoEm = "16 de dezembro de 2026";

export default function PoliticaPage() {
  return (
    <>
      <Header />
      <div className="bg-night pt-32 pb-14 text-white">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">LGPD</p>
          <h1 className="mt-3 font-display text-4xl font-bold">Política de Privacidade</h1>
          <p className="mt-3 text-white/70">Última atualização: {atualizadoEm}</p>
        </div>
      </div>

      <main
        id="conteudo"
        className="mx-auto max-w-3xl px-5 py-14 sm:px-8 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-1.5 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-fg/90 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-fg/90"
      >
        <p>
          A <strong>{site.name}</strong> respeita a sua privacidade. Esta política explica, de forma simples, como
          tratamos os dados pessoais enviados por este site, em conformidade com a Lei Geral de Proteção de Dados
          (Lei nº 13.709/2018 — LGPD).
        </p>

        <h2>1. Quem é o controlador dos dados</h2>
        <p>
          {site.name}, CNPJ {PREENCHER}, com sede em {site.address} — {site.city}/{site.state}. Contato do encarregado
          (DPO): <a href={`mailto:${site.email}`} className="text-link underline">{site.email}</a>.
        </p>

        <h2>2. Quais dados coletamos</h2>
        <ul>
          <li>Dados que você informa no formulário de contato: nome, e-mail, WhatsApp, assunto e mensagem.</li>
          <li>
            Um código derivado do seu endereço IP (hash criptográfico irreversível), usado apenas para evitar spam e
            abusos. Não armazenamos o IP em texto puro.
          </li>
          <li>Data e hora do envio.</li>
        </ul>

        <h2>3. Para que usamos</h2>
        <ul>
          <li>Responder ao seu contato e prestar o atendimento solicitado (emissão, renovação ou dúvidas sobre certificado digital).</li>
          <li>Proteger o formulário contra envios automatizados e abusivos.</li>
        </ul>
        <p>
          A base legal é o seu <strong>consentimento</strong> (art. 7º, I, da LGPD), dado ao marcar a caixa de aceite,
          e o <strong>legítimo interesse</strong> para a prevenção de fraudes (art. 7º, IX).
        </p>

        <h2>4. Compartilhamento</h2>
        <p>
          Não vendemos seus dados. Eles podem ser processados por fornecedores que nos ajudam a operar o site, como
          hospedagem (Vercel), banco de dados (Neon) e envio de e-mails (Resend), apenas para as finalidades acima.
          Esses serviços podem armazenar dados fora do Brasil, com as salvaguardas previstas na LGPD.
        </p>

        <h2>5. Por quanto tempo guardamos</h2>
        <p>
          Mantemos as mensagens pelo tempo necessário para o atendimento e por até 10 (dez) anos depois, salvo
          obrigação legal. Depois disso, os dados são excluídos.
        </p>

        <h2>6. Seus direitos</h2>
        <p>Você pode, a qualquer momento, solicitar:</p>
        <ul>
          <li>confirmação e acesso aos seus dados;</li>
          <li>correção de dados incompletos ou desatualizados;</li>
          <li>exclusão dos dados tratados com base no consentimento;</li>
          <li>revogação do consentimento;</li>
          <li>informações sobre compartilhamento.</li>
        </ul>
        <p>
          Para exercer seus direitos, fale com a gente pelo e-mail <a href={`mailto:${site.email}`} className="text-link underline">{site.email}</a> ou pelo WhatsApp{" "}
          {site.whatsapp.display}.
        </p>

        <h2>7. Segurança</h2>
        <p>
          Usamos conexões criptografadas (HTTPS), acesso restrito ao painel administrativo e armazenamento em
          provedores com padrões reconhecidos de segurança.
        </p>

        <h2>8. Cookies</h2>
        <p>
          Este site não usa cookies de rastreamento ou publicidade. Guardamos apenas sua preferência de tema
          (claro/escuro) no seu navegador.
        </p>

        <h2>9. Alterações</h2>
        <p>Esta política pode ser atualizada. A data da última versão fica sempre no topo da página.</p>

        <p className="mt-12">
          <Link href="/" className="font-semibold text-link hover:underline">
            ← Voltar ao site
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}

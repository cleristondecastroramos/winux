import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { contatoSchema, ASSUNTOS } from "@/lib/contato-schema";
import { DbConfigError, getSql, runQuery } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 3000; // tempo mínimo de preenchimento (antibot)
const RATE_WINDOW_MIN = 10; // janela do limite por IP
const RATE_MAX = 3; // envios permitidos na janela

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Hash do IP com sal secreto: nunca guardamos o IP em texto puro. */
function hashIp(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "desconhecido";
  const salt = process.env.IP_HASH_SALT || "winux-sal-padrao";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json(400, { ok: false, message: "Requisição inválida." });
  }

  // 1) Honeypot: humanos não veem esse campo. Se veio preenchido, fingimos sucesso.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json(200, { ok: true });
  }

  // 2) Tempo mínimo de preenchimento
  const startedAt = Number(body.startedAt);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json(400, { ok: false, message: "Envio muito rápido. Confira os dados e tente de novo." });
  }

  // 3) Validação (Zod) — o servidor nunca confia no cliente
  const parsed = contatoSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json(422, { ok: false, message: "Revise os campos destacados.", fieldErrors });
  }
  const data = parsed.data;
  const ipHash = hashIp(req);

  try {
    const sql = getSql();

    // 4) Limite de envios por IP (consulta parametrizada)
    const [{ total }] = (await runQuery(
      () => sql`
        SELECT count(*)::int AS total FROM contatos
        WHERE ip_hash = ${ipHash}
          AND criado_em > now() - make_interval(mins => ${RATE_WINDOW_MIN})
      `,
    )) as { total: number }[];
    if (total >= RATE_MAX) {
      return json(429, {
        ok: false,
        message: "Você já enviou algumas mensagens agora há pouco. Aguarde alguns minutos ou chame no WhatsApp.",
      });
    }

    // 5) Gravação parametrizada (o driver envia os valores separados do SQL)
    await runQuery(
      () => sql`
        INSERT INTO contatos (nome, email, telefone, assunto, mensagem, aceite_lgpd, ip_hash)
        VALUES (${data.nome}, ${data.email}, ${data.telefone}, ${data.assunto}, ${data.mensagem}, ${data.aceite_lgpd}, ${ipHash})
      `,
    );
  } catch (err) {
    if (err instanceof DbConfigError) {
      console.error("[contato] DATABASE_URL não configurada");
      return json(503, { ok: false, message: "Formulário temporariamente indisponível. Fale com a gente pelo WhatsApp." });
    }
    console.error("[contato] erro ao gravar:", err);
    return json(503, {
      ok: false,
      retry: true,
      message: "Nosso servidor demorou para responder. Tente novamente em instantes ou chame no WhatsApp.",
    });
  }

  // 6) Opcional: aviso por e-mail via Resend (não bloqueia a resposta em caso de erro)
  await notifyByEmail(data).catch((e) => console.error("[contato] falha ao notificar:", e));

  return json(201, { ok: true });
}

async function notifyByEmail(data: { nome: string; email: string; telefone: string; assunto: keyof typeof ASSUNTOS; mensagem: string }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.NOTIFY_EMAIL || process.env.ADMIN_EMAIL;
  if (!key || !from || !to) return;

  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Novo contato pelo site: ${ASSUNTOS[data.assunto]}`,
      html: `<h2>Novo contato pelo site</h2>
        <p><b>Nome:</b> ${esc(data.nome)}<br><b>E-mail:</b> ${esc(data.email)}<br>
        <b>WhatsApp:</b> ${esc(data.telefone)}<br><b>Assunto:</b> ${esc(ASSUNTOS[data.assunto])}</p>
        <p style="white-space:pre-wrap">${esc(data.mensagem)}</p>`,
    }),
    signal: AbortSignal.timeout(5000),
  });
}

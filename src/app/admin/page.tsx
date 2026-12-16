import { redirect } from "next/navigation";
import { AlertCircle, Check, Inbox, LogOut, Mail, RotateCcw } from "lucide-react";
import { getSession } from "@/lib/auth";
import { DbConfigError, getSql, runQuery, type Contato } from "@/lib/db";
import { ASSUNTOS, maskPhone, type Assunto } from "@/lib/contato-schema";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/icons";
import { logout, toggleLido } from "./actions";

export const dynamic = "force-dynamic";

const dateFmt = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Fortaleza", // mesmo fuso de Teresina (UTC-3)
});

async function loadContatos(filtro: string) {
  const sql = getSql();
  const rows =
    filtro === "nao-lidos"
      ? await runQuery(
          () => sql`SELECT id, nome, email, telefone, assunto, mensagem, criado_em, lido
                    FROM contatos WHERE lido = false ORDER BY criado_em DESC LIMIT 200`,
        )
      : await runQuery(
          () => sql`SELECT id, nome, email, telefone, assunto, mensagem, criado_em, lido
                    FROM contatos ORDER BY criado_em DESC LIMIT 200`,
        );
  const [{ total }] = (await runQuery(
    () => sql`SELECT count(*)::int AS total FROM contatos WHERE lido = false`,
  )) as { total: number }[];
  return { contatos: rows as Contato[], naoLidos: total };
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ filtro?: string }> }) {
  // Toda a página só roda depois de checar a sessão no servidor.
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const { filtro = "todos" } = await searchParams;

  let data: Awaited<ReturnType<typeof loadContatos>> | null = null;
  let erro = "";
  try {
    data = await loadContatos(filtro);
  } catch (e) {
    erro =
      e instanceof DbConfigError
        ? "DATABASE_URL não configurada. Veja o README."
        : "Não foi possível carregar os contatos agora (o banco pode estar acordando). Recarregue a página.";
  }

  return (
    <>
      <header className="bg-night text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Logo />
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-white/70 sm:inline">{session.email}</span>
            <form action={logout}>
              <button className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">
                <LogOut className="size-4" aria-hidden="true" /> Sair
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold">Contatos do site</h1>
            {data && (
              <p className="mt-1 text-muted">
                {data.naoLidos} não lido{data.naoLidos === 1 ? "" : "s"}
              </p>
            )}
          </div>
          <nav aria-label="Filtro" className="flex gap-2 text-sm">
            {[
              ["todos", "Todos"],
              ["nao-lidos", "Não lidos"],
            ].map(([value, label]) => (
              <a
                key={value}
                href={`/admin?filtro=${value}`}
                aria-current={filtro === value ? "page" : undefined}
                className={`rounded-full px-4 py-2 font-medium ${
                  filtro === value ? "bg-primary-600 text-white" : "glass hover:bg-primary-600/10"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {erro && (
          <p role="alert" className="mt-8 flex items-center gap-2 rounded-2xl bg-red-500/10 px-5 py-4 text-red-700 dark:text-red-300">
            <AlertCircle className="size-5" aria-hidden="true" /> {erro}
          </p>
        )}

        {data && data.contatos.length === 0 && (
          <div className="glass mt-8 flex flex-col items-center rounded-3xl px-6 py-16 text-center">
            <Inbox className="size-10 text-muted" aria-hidden="true" />
            <p className="mt-3 font-semibold">Nenhum contato por aqui.</p>
          </div>
        )}

        <ul className="mt-8 space-y-4">
          {data?.contatos.map((c) => (
            <li
              key={c.id}
              className={`glass rounded-2xl p-5 sm:p-6 ${c.lido ? "opacity-70" : "border-l-4 border-l-gold"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold">
                    {c.nome}
                    {!c.lido && (
                      <span className="ml-2 rounded-full bg-gold px-2 py-0.5 align-middle text-xs font-bold text-night">novo</span>
                    )}
                  </p>
                  <p className="text-sm text-muted">
                    {ASSUNTOS[c.assunto as Assunto] ?? c.assunto} · {dateFmt.format(new Date(c.criado_em))}
                  </p>
                </div>
                <form action={toggleLido}>
                  <input type="hidden" name="id" value={c.id} />
                  <input type="hidden" name="lido" value={String(!c.lido)} />
                  <button className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-primary-600/10">
                    {c.lido ? <RotateCcw className="size-4" aria-hidden="true" /> : <Check className="size-4" aria-hidden="true" />}
                    {c.lido ? "Marcar como não lido" : "Marcar como lido"}
                  </button>
                </form>
              </div>
              <p className="mt-4 whitespace-pre-wrap">{c.mensagem}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a
                  href={`https://wa.me/55${c.telefone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-whatsapp-ink hover:underline dark:text-whatsapp"
                >
                  <WhatsAppIcon className="size-4" /> {maskPhone(c.telefone)}
                </a>
                <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 font-medium text-link hover:underline">
                  <Mail className="size-4" aria-hidden="true" /> {c.email}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

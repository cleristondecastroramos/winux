"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { ASSUNTOS, maskPhone, validateContato } from "@/lib/contato-shared";
import { btn } from "./ui/buttons";

type Status = "idle" | "sending" | "retrying" | "success" | "error";
type FieldErrors = Partial<Record<string, string>>;

const REQUEST_TIMEOUT_MS = 20000;

/** Envia o formulário; tenta de novo uma vez se o servidor/banco demorar (Neon "acordando"). */
async function postContato(payload: unknown, onRetry: () => void) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const data = await res.json().catch(() => ({}));
      const retryable = res.status === 503 && data.retry;
      if (retryable && attempt === 0) {
        onRetry();
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
      return { status: res.status, data };
    } catch {
      if (attempt === 0) {
        onRetry();
        continue;
      }
      return {
        status: 0,
        data: { message: "Não foi possível conectar. Verifique sua internet ou chame no WhatsApp." },
      };
    }
  }
  return { status: 0, data: { message: "Tente novamente em instantes." } };
}

const inputCls =
  "mt-1.5 block w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg placeholder:text-muted/70 shadow-sm transition focus:border-primary-600 focus:ring-4 focus:ring-primary-600/15 focus:outline-none aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const [telefone, setTelefone] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      nome: String(fd.get("nome") ?? ""),
      email: String(fd.get("email") ?? ""),
      telefone,
      assunto: String(fd.get("assunto") ?? ""),
      mensagem: String(fd.get("mensagem") ?? ""),
      aceite_lgpd: fd.get("aceite_lgpd") === "on",
      website: String(fd.get("website") ?? ""), // honeypot
      startedAt: startedAt.current,
    };

    // Validação no cliente (o servidor valida de novo)
    const fe: FieldErrors = validateContato(payload);
    if (Object.keys(fe).length > 0) {
      setErrors(fe);
      setStatus("error");
      setMessage("Revise os campos destacados.");
      // Leva o foco ao primeiro campo com erro
      const first = Object.keys(fe)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    setMessage("");

    const { status: code, data } = await postContato(payload, () => {
      setStatus("retrying");
      setMessage("O servidor está acordando… tentando novamente.");
    });

    if (code >= 200 && code < 300) {
      setStatus("success");
      setMessage("Mensagem enviada! Em breve entraremos em contato pelo WhatsApp ou e-mail.");
      formRef.current?.reset();
      setTelefone("");
      startedAt.current = Date.now();
      return;
    }
    setErrors(data.fieldErrors ?? {});
    setStatus("error");
    setMessage(data.message ?? "Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.");
  }

  const busy = status === "sending" || status === "retrying";
  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-erro`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
        {errors[name]}
      </p>
    ) : null;
  const aria = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-erro` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="form-status">
      {/* Honeypot: invisível para pessoas, bots costumam preencher */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Não preencha este campo
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className="text-sm font-medium">
            Nome <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input id="nome" name="nome" type="text" autoComplete="name" required maxLength={120} className={inputCls} placeholder="Seu nome" {...aria("nome")} />
          {err("nome")}
        </div>
        <div>
          <label htmlFor="telefone" className="text-sm font-medium">
            WhatsApp <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            value={telefone}
            onChange={(e) => setTelefone(maskPhone(e.target.value))}
            className={inputCls}
            placeholder="(86) 99999-9999"
            {...aria("telefone")}
          />
          {err("telefone")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-medium">
            E-mail <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} className={inputCls} placeholder="voce@email.com" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="assunto" className="text-sm font-medium">
            Assunto <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <select id="assunto" name="assunto" required defaultValue="" className={inputCls} {...aria("assunto")}>
            <option value="" disabled>
              Selecione…
            </option>
            {Object.entries(ASSUNTOS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {err("assunto")}
        </div>
      </div>

      <div>
        <label htmlFor="mensagem" className="text-sm font-medium">
          Mensagem <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          required
          maxLength={2000}
          className={`${inputCls} resize-y`}
          placeholder="Conte como podemos ajudar"
          {...aria("mensagem")}
        />
        {err("mensagem")}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            name="aceite_lgpd"
            required
            className="mt-0.5 size-5 shrink-0 rounded accent-primary-600"
            {...aria("aceite_lgpd")}
          />
          <span>
            Li e concordo com a{" "}
            <Link href="/politica-de-privacidade" className="font-medium text-link underline underline-offset-2">
              Política de Privacidade
            </Link>{" "}
            e autorizo o uso dos meus dados para retorno deste contato.
          </span>
        </label>
        {err("aceite_lgpd")}
      </div>

      <button type="submit" disabled={busy} className={`${btn.primary} w-full sm:w-auto`}>
        {busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-5" aria-hidden="true" />}
        {busy ? "Enviando…" : "Enviar mensagem"}
      </button>

      <div id="form-status" role="status" aria-live="polite" className="min-h-6">
        {message && (
          <p
            className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
              status === "success"
                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : status === "error"
                  ? "bg-red-500/10 text-red-700 dark:text-red-300"
                  : "bg-primary-600/10 text-primary-700 dark:text-primary-200"
            }`}
          >
            {status === "success" ? (
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            ) : status === "error" ? (
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            ) : (
              <Loader2 className="mt-0.5 size-4 shrink-0 animate-spin" aria-hidden="true" />
            )}
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

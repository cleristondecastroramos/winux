"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSession, destroySession, getSession, verifyCredentials } from "@/lib/auth";
import { getSql, runQuery } from "@/lib/db";

// Limitador simples de tentativas de login (por instância do servidor).
const attempts = new Map<string, { count: number; until: number }>();
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const rec = attempts.get(ip);
  if (rec && rec.count >= MAX_ATTEMPTS && rec.until > now) {
    return { error: "Muitas tentativas. Aguarde 15 minutos." };
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  // Pequeno atraso para dificultar força bruta
  await new Promise((r) => setTimeout(r, 400));

  if (!verifyCredentials(email, password)) {
    const count = rec && rec.until > now ? rec.count + 1 : 1;
    attempts.set(ip, { count, until: now + LOCK_MS });
    return { error: "E-mail ou senha inválidos." };
  }

  attempts.delete(ip);
  await createSession(email);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/** Marca um contato como lido (ou não lido). Só roda com sessão válida. */
export async function toggleLido(formData: FormData) {
  if (!(await getSession())) redirect("/admin/login");

  const parsed = z
    .object({ id: z.uuid(), lido: z.enum(["true", "false"]) })
    .safeParse({ id: formData.get("id"), lido: formData.get("lido") });
  if (!parsed.success) return;

  const sql = getSql();
  const lido = parsed.data.lido === "true";
  await runQuery(() => sql`UPDATE contatos SET lido = ${lido} WHERE id = ${parsed.data.id}`);
  revalidatePath("/admin");
}

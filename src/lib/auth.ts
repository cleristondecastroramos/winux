import "server-only";
import { cookies } from "next/headers";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";

/**
 * Login único do painel /admin: e-mail + senha definidos em variáveis
 * de ambiente, sessão assinada (HMAC) em cookie httpOnly.
 * Não existe cadastro: só o ADMIN_EMAIL consegue entrar.
 */
export const SESSION_COOKIE = "winux_admin";
const SESSION_HOURS = 8;

function getSecret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET ausente ou curto (mín. 32 caracteres).");
  return s;
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

/** Confere e-mail e senha com ADMIN_EMAIL e ADMIN_PASSWORD_HASH (formato scrypt:sal:hash). */
export function verifyCredentials(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const stored = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!adminEmail || !stored) return false;

  const [algo, salt, hash] = stored.split(":");
  if (algo !== "scrypt" || !salt || !hash) return false;

  // Calcula o hash mesmo se o e-mail estiver errado (evita diferença de tempo).
  const candidate = scryptSync(password, Buffer.from(salt, "hex"), 64).toString("hex");
  const passwordOk = safeEqual(candidate, hash);
  const emailOk = safeEqual(email.trim().toLowerCase(), adminEmail);
  return passwordOk && emailOk;
}

export async function createSession(email: string) {
  const exp = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ email: email.toLowerCase(), exp })).toString("base64url");
  const jar = await cookies();
  jar.set(SESSION_COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_HOURS * 60 * 60,
  });
}

export async function destroySession() {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, "", { path: "/admin", maxAge: 0 });
}

/** Retorna a sessão válida do administrador ou null. */
export async function getSession(): Promise<{ email: string } | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  try {
    if (!safeEqual(sign(payload), sig)) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { email: string; exp: number };
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (!adminEmail || data.email !== adminEmail || Date.now() > data.exp) return null;
    return { email: data.email };
  } catch {
    return null;
  }
}

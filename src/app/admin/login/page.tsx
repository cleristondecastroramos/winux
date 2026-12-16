import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { Logo } from "@/components/ui/Logo";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center rounded-2xl bg-night py-5">
          <Logo />
        </div>
        <div className="glass rounded-3xl p-7 shadow-sm">
          <h1 className="font-display text-2xl font-bold">Acesso restrito</h1>
          <p className="mt-1 mb-6 text-sm text-muted">Painel de contatos da Winux Tecnologia.</p>
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-link hover:underline">← Voltar ao site</Link>
        </p>
      </div>
    </main>
  );
}

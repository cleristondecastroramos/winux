import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-night px-5 text-center text-white">
      <div>
        <p className="font-display text-7xl font-extrabold text-gold-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold">Página não encontrada</h1>
        <Link href="/" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-night">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}

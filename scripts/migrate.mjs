// Roda os arquivos SQL de db/migrations no Neon, em ordem.
// Uso: npm run db:migrate   (lê DATABASE_URL do .env.local)
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL não encontrada. Crie o .env.local antes (veja .env.example).");
  process.exit(1);
}

const sql = neon(url);
const dir = join(process.cwd(), "db", "migrations");
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

for (const file of files) {
  const text = await readFile(join(dir, file), "utf8");
  // O driver HTTP executa um comando por vez: separa por ";" no fim da linha.
  const statements = text
    .split(/;\s*$/m)
    .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);
  for (const stmt of statements) await sql.query(stmt);
  console.log(`✔ ${file} (${statements.length} comandos)`);
}
console.log("Migração concluída.");

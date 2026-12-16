// Gera o valor de ADMIN_PASSWORD_HASH (scrypt) para o login do painel /admin.
// Uso: npm run hash-password
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question("Digite a senha do painel (mín. 12 caracteres): ");
rl.close();

if (!password || password.length < 12) {
  console.error("Senha muito curta. Use pelo menos 12 caracteres.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64).toString("hex");
console.log("\nCole no .env.local e na Vercel:\n");
console.log(`ADMIN_PASSWORD_HASH="scrypt:${salt.toString("hex")}:${hash}"`);

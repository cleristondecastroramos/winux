# Winux Tecnologia — site institucional

Site de página única da **Winux Tecnologia** (certificado digital e-CPF e e-CNPJ, A1 e A3, em Teresina/PI e em todo o Brasil).

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Lucide · Zod · Neon (Postgres serverless) · Vercel.

---

## 1. Rodar localmente

Requisitos: Node.js 20.6 ou superior (testado no Node 24).

```bash
npm install
cp .env.example .env.local     # no Windows: copy .env.example .env.local
npm run dev                    # http://localhost:3000
```

Sem `DATABASE_URL`, o site funciona normalmente, mas o formulário mostra a mensagem “Formulário temporariamente indisponível”. Isso é esperado.

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run build` | Gera a versão de produção (e checa os tipos) |
| `npm run start` | Roda a versão de produção |
| `npm run typecheck` | Checa os tipos do TypeScript |
| `npm run hash-password` | Gera o `ADMIN_PASSWORD_HASH` para o painel |
| `npm run db:migrate` | Cria a tabela `contatos` no Neon (lê o `.env.local`) |

---

## 2. Configurar o banco no Neon (plano gratuito)

1. Acesse **https://neon.tech** e crie uma conta (pode ser com o GitHub ou o Google).
2. Clique em **New Project**:
   - **Name:** `winux-site`
   - **Postgres version:** a padrão (16 ou 17)
   - **Region:** **AWS São Paulo (sa-east-1)**, se aparecer na lista. Se não aparecer, use **AWS US East (N. Virginia)**.
3. No painel do projeto, clique em **Connect**:
   - deixe a opção **Connection pooling** **ativada** (a URL terá `-pooler` no host);
   - copie a connection string. Ela tem este formato:
     `postgresql://usuario:senha@ep-xxxx-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require`
4. Cole no `.env.local`:
   ```
   DATABASE_URL="postgresql://...-pooler...neon.tech/neondb?sslmode=require"
   ```
5. Crie a tabela. Escolha **uma** das opções:
   - **Opção A (terminal):** `npm run db:migrate`
   - **Opção B (navegador):** no Neon, abra **SQL Editor**, cole o conteúdo de [`db/migrations/001_contatos.sql`](db/migrations/001_contatos.sql) e clique em **Run**.
6. Reinicie o `npm run dev` e envie um teste pelo formulário. O registro aparece no `/admin` e em **Tables → contatos** no Neon.

> **Sobre o plano gratuito:** o Neon desliga o compute depois de alguns minutos sem uso. Por isso, a primeira consulta depois de um tempo parado pode levar alguns segundos. O site já trata isso: o servidor espera até 9 s e tenta de novo uma vez, e o formulário também refaz o envio automaticamente, com a mensagem “O servidor está acordando… tentando novamente”.

### Estrutura da tabela `contatos`

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | `DEFAULT gen_random_uuid()` |
| `nome` | text | 2 a 120 caracteres |
| `email` | text | até 160 caracteres |
| `telefone` | text | só dígitos, 10 ou 11 (WhatsApp com DDD) |
| `assunto` | text | `CHECK` em `duvida`, `interesse_ecpf`, `interesse_ecnpj`, `outro` |
| `mensagem` | text | 10 a 2000 caracteres |
| `aceite_lgpd` | boolean | obrigatório e `= true` |
| `ip_hash` | text | SHA-256 do IP com sal secreto (o IP nunca é salvo) |
| `criado_em` | timestamptz | `DEFAULT now()`, com índice |
| `lido` | boolean | `DEFAULT false` |

---

## 3. Painel `/admin`

O painel tem login único, com e-mail e senha guardados em variáveis de ambiente e sessão em cookie `httpOnly` assinado (HMAC). Não existe página de cadastro: só o `ADMIN_EMAIL` consegue entrar. A listagem e a ação “marcar como lido” rodam no servidor e checam a sessão antes.

1. Gere o hash da senha (use pelo menos 12 caracteres):
   ```bash
   npm run hash-password
   ```
2. Copie a linha `ADMIN_PASSWORD_HASH="scrypt:..."` para o `.env.local`.
3. Preencha `ADMIN_EMAIL` com o seu e-mail.
4. Gere um `SESSION_SECRET` aleatório:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
5. Acesse `http://localhost:3000/admin`.

Proteções do login: 5 tentativas erradas por IP bloqueiam o acesso por 15 minutos, há um pequeno atraso a cada tentativa e a comparação é feita em tempo constante.

---

## 4. Antispam do formulário

- **Honeypot:** um campo `website` fica invisível para pessoas. Se vier preenchido, o envio é descartado em silêncio.
- **Tempo mínimo:** envios feitos em menos de 3 s depois de abrir a página são recusados.
- **Limite por IP:** no máximo 3 envios a cada 10 minutos, contados pelo `ip_hash` na própria tabela.
- **Validação dupla:** o Zod valida no navegador e de novo no servidor. As consultas são parametrizadas (o driver do Neon envia os valores separados do SQL).

---

## 5. Notificação por e-mail (opcional, Resend)

1. Crie uma conta gratuita em **https://resend.com** e verifique o seu domínio.
2. Gere uma API key.
3. Preencha as variáveis:
   ```
   RESEND_API_KEY="re_..."
   RESEND_FROM="Site Winux <contato@winuxtecnologia.com.br>"
   NOTIFY_EMAIL="para-onde-enviar@exemplo.com"   # opcional; padrão = ADMIN_EMAIL
   ```

Se essas variáveis ficarem vazias, o site só não envia o e-mail e o resto funciona normalmente.

---

## 6. Deploy na Vercel (gratuito)

1. Suba o projeto para um repositório no GitHub. O `.env.local` **não** vai junto, porque está no `.gitignore`.
2. Em **https://vercel.com**, clique em **Add New → Project** e importe o repositório. O framework (Next.js) é detectado sozinho.
3. Em **Settings → Environment Variables**, cadastre as mesmas variáveis do `.env.local`:
   `DATABASE_URL`, `IP_HASH_SALT`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL` e, se for usar, as do Resend.
   - Outra opção para o banco: a integração oficial **Neon** da Vercel (em **Storage**) cria o `DATABASE_URL` automaticamente.
4. Clique em **Deploy**.
5. **Domínio (já configurado):** `winuxtecnologia.com.br` e `www` estão no projeto. DNS no Registro.br: `A @ 216.198.79.1`, `A @ 64.29.17.1` e `CNAME www b9249505072e4ec1.vercel-dns-017.com`. `NEXT_PUBLIC_SITE_URL=https://winuxtecnologia.com.br`.

> Nunca use o prefixo `NEXT_PUBLIC_` em `DATABASE_URL` nem nas outras variáveis secretas. O cliente do banco (`src/lib/db.ts`) importa `server-only`, então o build falha se alguém tentar usá-lo num componente de cliente.

---

## 7. Site publicado

- Produção: https://winuxtecnologia.com.br (projeto `winux-tecnologia` na Vercel; `www` redireciona para o endereço sem www, e https://winux-tecnologia.vercel.app continua ativo)
- Código: https://github.com/cleristondecastroramos/winux (conectado à Vercel)
- **Deploy automático:** cada `git push` na branch `main` publica em produção; outras branches geram uma prévia com link próprio.
- Deploy manual pelo terminal (opcional): `npx vercel deploy --prod`
- Animações: CSS + um único IntersectionObserver (`src/components/ui/Reveal.tsx`), respeitando `prefers-reduced-motion`. Troquei a biblioteca de animação por essa versão leve para a página carregar mais rápido no celular.
- O painel `/admin` só funciona depois de cadastrar `ADMIN_EMAIL` e `ADMIN_PASSWORD_HASH` na Vercel.

---

## 8. Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Telefones, WhatsApp, e-mail, endereço, Instagram | `src/lib/site.ts` |
| Perguntas frequentes | `src/content/faq.ts` |
| Depoimentos (a seção aparece sozinha quando houver itens) | `src/content/depoimentos.ts` |
| Cores e fontes | `src/app/globals.css` (bloco `@theme`) |
| Política de Privacidade | `src/app/politica-de-privacidade/page.tsx` |
| Seções da página | `src/components/sections/*` |

## Estrutura

```
src/
  app/
    api/contato/route.ts      → POST do formulário (Zod + antispam + Neon)
    admin/                    → login e painel de contatos
    politica-de-privacidade/  → LGPD
    layout.tsx                → SEO, fontes, JSON-LD LocalBusiness
    page.tsx                  → página única + JSON-LD FAQPage
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.tsx
  components/                 → Header, Footer, formulário, seções, UI
  content/                    → FAQ e depoimentos
  lib/                        → site.ts, db.ts, auth.ts, contato-schema.ts
db/migrations/001_contatos.sql
scripts/                      → hash-password.mjs, migrate.mjs
```

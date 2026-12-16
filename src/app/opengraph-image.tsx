import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Winux Tecnologia — Certificado digital e-CPF e e-CNPJ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (Open Graph) com a logo original, gerada no build. */
export default async function OpengraphImage() {
  const png = await readFile(join(process.cwd(), "public/images/logo-winux.png"));
  const symbol = `data:image/png;base64,${png.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background:
            "radial-gradient(circle at 12% 10%, rgba(245,179,1,0.30), transparent 45%), radial-gradient(circle at 92% 85%, rgba(6,182,212,0.30), transparent 45%), #070b1a",
          color: "white",
        }}
      >
        <div style={{ display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={symbol} width={440} height={253} alt="" />
        </div>
        <div style={{ fontSize: 60, fontWeight: 800, marginTop: 36, lineHeight: 1.1, maxWidth: 1000 }}>
          Certificado digital e-CPF e e-CNPJ
        </div>
        <div style={{ fontSize: 30, marginTop: 22, color: "rgba(255,255,255,0.8)" }}>
          Atendimento rápido e suporte do início ao fim · Teresina e todo o Brasil
        </div>
      </div>
    ),
    size,
  );
}

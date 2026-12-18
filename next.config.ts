import type { NextConfig } from "next";

// Cabeçalhos de segurança básicos aplicados a todas as rotas.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [60, 75] },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  // Endereço oficial sem "www": quem acessar www.winuxtecnologia.com.br é levado para winuxtecnologia.com.br.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.winuxtecnologia.com.br" }],
        destination: "https://winuxtecnologia.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

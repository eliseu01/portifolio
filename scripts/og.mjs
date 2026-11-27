// Gera public/og.png (imagem de compartilhamento 1200×630). Rode: node scripts/og.mjs
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0c0a09"/>
  <rect x="64" y="64" width="12" height="12" rx="6" fill="#4ade80"/>
  <text x="92" y="76" font-family="Consolas, monospace" font-size="24" fill="#a8a29e">eliseucoelho.vercel.app</text>
  <text x="64" y="270" font-family="Segoe UI, Arial, sans-serif" font-size="88" font-weight="600" fill="#f5f5f4">Eliseu Coelho</text>
  <text x="64" y="350" font-family="Segoe UI, Arial, sans-serif" font-size="38" fill="#d6d3d1">Software engineer · B2B integrations · AI-assisted builder</text>
  <text x="64" y="404" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#a8a29e">Developer at Mercado Eletrônico · São Luís, Brazil</text>
  <rect x="64" y="510" width="1072" height="2" fill="#292524"/>
  <text x="64" y="566" font-family="Consolas, monospace" font-size="26" fill="#a5b4fc">.NET · Kafka · Kubernetes · Next.js · Supabase · AWS · Claude Code</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL("../public/og.png", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1"));
console.log("public/og.png gerado");

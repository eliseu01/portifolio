// Monta uma tabela em Markdown com as notas do Lighthouse (execução mediana de cada página).
// Usada pelo workflow lighthouse.yml no resumo do job e no comentário do PR.
//
// Uso: node scripts/lhci-summary.mjs > lhci-summary.md   (depois de rodar o lhci)

import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../lhci-report/manifest.json", import.meta.url), "utf8"));
const config = JSON.parse(await readFile(new URL("../lighthouserc.json", import.meta.url), "utf8"));
const min = Object.fromEntries(
  Object.entries(config.ci.assert.assertions).map(([k, [, opts]]) => [k.replace("categories:", ""), opts.minScore]),
);

const cats = [
  ["performance", "Desempenho"],
  ["accessibility", "Acessibilidade"],
  ["best-practices", "Boas práticas"],
  ["seo", "SEO"],
];

const cell = (key, score) => {
  const n = Math.round(score * 100);
  return `${score >= min[key] ? "✅" : "❌"} ${n}`;
};

const rows = manifest
  .filter((r) => r.isRepresentativeRun)
  .map((r) => {
    const path = new URL(r.url).pathname.replace(/\.html$/, "").replace(/^\/index$/, "/");
    return `| \`${path}\` | ${cats.map(([k]) => cell(k, r.summary[k])).join(" | ")} |`;
  });

console.log(
  [
    "### Lighthouse",
    "",
    `| Página | ${cats.map(([, label]) => label).join(" | ")} |`,
    `| --- | ${cats.map(() => "---").join(" | ")} |`,
    ...rows,
    "",
    `Mínimo: ${cats.map(([k, label]) => `${label} ${Math.round(min[k] * 100)}`).join(" · ")}. ` +
      "Mediana de 3 execuções no PC, com o build deste PR. Relatórios completos nos artefatos do job.",
  ].join("\n"),
);

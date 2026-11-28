// Atualiza src/data/github-repos.json com os repositórios públicos que têm o tópico "portfolio".
// Roda toda semana no GitHub Actions (.github/workflows/sync-github.yml), que abre um PR quando algo muda.
// Para mostrar um projeto novo em "Outros projetos", basta colocar o tópico "portfolio" no repositório.
//
// Uso local: node scripts/sync-github.mjs   (GITHUB_TOKEN é opcional; sem ele vale o limite público da API)

import { writeFile } from "node:fs/promises";

const USER = "eliseu01";
const TOPIC = "portfolio";
const OUT = new URL("../src/data/github-repos.json", import.meta.url);

const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-sync" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner&sort=pushed`, { headers });
if (!res.ok) {
  console.error(`GitHub respondeu ${res.status}: ${await res.text()}`);
  process.exit(1);
}

const repos = (await res.json())
  .filter((r) => !r.private && !r.fork && !r.archived && r.topics?.includes(TOPIC))
  // A API já devolve do push mais recente para o mais antigo; a data não vai para o arquivo
  // para o PR semanal só aparecer quando algo visível mudar.
  .map((r) => ({
    name: r.name,
    url: r.html_url,
    description: r.description ?? "",
    language: r.language ?? null,
    topics: r.topics.filter((t) => t !== TOPIC).sort(),
  }));

await writeFile(OUT, JSON.stringify(repos, null, 2) + "\n");
console.log(`${repos.length} repositório(s) com o tópico "${TOPIC}": ${repos.map((r) => r.name).join(", ")}`);

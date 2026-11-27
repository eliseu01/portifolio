import type { APIRoute } from "astro";
import { site, hero, projects, experience, aiSection, now, stack, paths } from "../data/site";

// Versão em texto do site para leitores automáticos (LLMs, triagem de currículo).
export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${hero.title.en}`,
    "",
    hero.body.en,
    "",
    `- Portfolio (pt-BR): ${site.url}/`,
    `- Portfolio (en): ${site.url}/en`,
    `- GitHub: ${site.github}`,
    `- LinkedIn: ${site.linkedin}`,
    "",
    "## Case studies",
    ...projects.map((p) => `- [${p.name.en}](${site.url}${paths.project("en", p.slug)}): ${p.oneLiner.en} (${p.metric.en})`),
    "",
    "## Experience",
    ...experience.map((j) => `- ${j.role.en}, ${j.org} (${j.period.en}): ${j.body.en}`),
    "",
    "## How I use AI",
    aiSection.body.en,
    "",
    "## Now",
    ...now.items.map((n) => `- ${n.en}`),
    "",
    "## Stack",
    stack.join(", "),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};

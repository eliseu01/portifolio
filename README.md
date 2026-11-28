# eliseucoelho.vercel.app

Portfólio pessoal de Eliseu Coelho, em português (`/`) e inglês (`/en`).

- **Stack:** [Astro](https://astro.build) gerando HTML estático, CSS próprio com tokens de tema claro/escuro, fontes
  Geist e Geist Mono (self-host), sitemap e `llms.txt`. Quase nenhum JavaScript no cliente (só tema e copiar e-mail).
- **Conteúdo:** tudo em [`src/data/site.ts`](src/data/site.ts), nos dois idiomas. Para atualizar projetos,
  experiência ou a seção "Agora", mude só esse arquivo.
- **Estudos de caso:** uma página por projeto (`/projetos/<slug>` e `/en/projects/<slug>`), no formato problema →
  restrições → arquitetura → decisões → como a IA entrou → resultado → o que eu faria diferente.
- **Confidencialidade:** o trabalho no Mercado Eletrônico é descrito em termos genéricos, sem nomes internos,
  clientes, números de escala ou código.

## Automação

- **Outros projetos** vêm do GitHub: todo repositório público com o tópico `portfolio` entra na lista (os que já
  têm estudo de caso não se repetem). `scripts/sync-github.mjs` gera `src/data/github-repos.json`, e o workflow
  [Sincronizar projetos do GitHub](.github/workflows/sync-github.yml) roda toda segunda e abre um PR quando a lista
  muda. Descrições bilíngues ficam em `moreProjectDesc` (`src/data/site.ts`).
- **CI:** [`ci.yml`](.github/workflows/ci.yml) roda `astro check` + build em todo PR; a Vercel publica um preview
  de cada PR e só a `main` vai para produção.
- **Links quebrados:** [`links.yml`](.github/workflows/links.yml) confere todos os links do site toda segunda e
  abre uma issue se algum quebrou.
- **Lighthouse:** [`lighthouse.yml`](.github/workflows/lighthouse.yml) mede 4 páginas em todo PR, comenta as notas
  no PR e falha se alguma ficar abaixo do mínimo em [`lighthouserc.json`](lighthouserc.json). Localmente:
  `npx astro build && npx @lhci/cli@0.16.1 autorun`.

## Rodar

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + build em dist/
node scripts/og.mjs  # regenera public/og.png
```

Deploy automático na Vercel a cada push na `main`.

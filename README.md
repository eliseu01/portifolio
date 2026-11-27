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

## Rodar

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + build em dist/
node scripts/og.mjs  # regenera public/og.png
```

Deploy automático na Vercel a cada push na `main`.

# beeletronic

Site da Abelha Shopping - Beeletronic e da Beeletronic API — React 19 + TypeScript strict + Vite,
em português e inglês.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/{locale}/` | home: faixa da API, hero e estudo de caso |
| `/{locale}/api` | landing do produto: problema, 3 endpoints, curl, CTA |
| `/{locale}/precos` | 4 planos, comparativo, FAQ, nota de LGPD |
| `/{locale}/docs` | quickstart, auth, endpoints, erros, limites, SDK |
| `/{locale}/app` | painel: chaves, uso, plano, faturas |
| `/{locale}/entrar` | magic link |

`locale` é `pt` ou `en`. `/` redireciona para `/pt/`. As páginas de produto são servidas pelo
`index.html` do locale e resolvidas pelo caminho da URL (`src/site/routes.ts`); em produção o
Cloudflare faz o rewrite via `public/_redirects`, e o plugin `routeFallback` faz o mesmo no dev
e no preview.

## Estado da implementação

**Fase 1 concluída: interface com dados de demonstração.** Não há Worker, D1, Durable Object,
Resend ou Mercado Pago neste repositório ainda. Login, chaves, uso e faturas usam
`src/data/mock.ts`.

Preços vêm de `src/config/pricing.ts` — fonte única, como o brief exige. Nenhum valor
hardcoded em página.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor local em `http://localhost:5173` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | typecheck + build em `dist/` |
| `npm run preview` | serve o build local, com o mesmo fallback de rotas |

## Estrutura

```text
pt/index.html        # entrada PT
en/index.html        # entrada EN
index.html           # redireciona para /pt/
src/
├── components/      # nav, hero, faixa, seções, idioma
├── config/          # pricing.ts (fonte única de preço)
├── data/            # profile, mock do painel
├── i18n/            # pt/en da interface e do site
├── pages/           # api, precos, docs, app, entrar
├── site/            # rotas e metadados por página
└── styles/          # global.css
```

## Paleta

Preto `#0a0a0b` e amarelo `#fedd24`, do projeto de identidade "Bee". O amarelo é o único
acento.

## Deploy

Destino definido: Cloudflare. O repositório ainda não tem `wrangler.toml` nem Worker — isso
entra na fase de backend. O `public/_redirects` já está pronto para Cloudflare Pages.

`hreflang`, canonical e sitemap apontam para `https://beeletronic.vercel.app`; troque pelo
domínio final antes de publicar.

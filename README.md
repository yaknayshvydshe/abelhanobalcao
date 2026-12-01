# beeletronic

Site da Abelha Shopping - Beeletronic — React 19 + TypeScript strict + Vite, em português e inglês.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | redireciona para `/pt/` |
| `/pt/` | português brasileiro (padrão) |
| `/en/` | inglês |

Cada rota é um HTML próprio (`pt/index.html`, `en/index.html`), com `lang` correto no
`<html>`, título, descrição e `hreflang`. O idioma é resolvido no build e pelo caminho da
URL — não há troca em memória nem `localStorage`.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor local em `http://localhost:5173` |
| `npm run typecheck` | `tsc --noEmit`, sem gerar arquivos |
| `npm run build` | Typecheck + build multi-página em `dist/` |
| `npm run preview` | Serve o build local |

## Estrutura

```text
pt/index.html        # entrada PT
en/index.html        # entrada EN
index.html           # redireciona para /pt/
src/
├── components/      # seções, Reveal, seletor de idioma, bandeiras
├── data/            # conteúdo neutro de idioma (profile, projects)
├── i18n/            # pt.ts, en.ts, tipos e resolução por rota
├── styles/          # global.css
├── types.ts
├── App.tsx
└── main.tsx
```

Texto de interface e de projeto vive em `src/i18n`. `src/data` guarda só o que não
traduz: slug, nome próprio, ano, stack, links.

## Paleta

Preto `#0a0a0b` e amarelo `#fedd24`, vindos do projeto de identidade "Bee". O amarelo é o
único acento; a marca (`public/abelha.svg`) usa a mesma cor.

## Deploy

Vercel, preset Vite, build `npm run build`, output `dist`. `vercel.json` redireciona `/`
para `/pt/`. Nenhuma variável de ambiente necessária.

O `hreflang` em `pt/index.html` e `en/index.html` aponta para
`https://beeletronic.vercel.app`. Troque pelo domínio final antes de publicar — `hreflang`
relativo não é aceito pelo Google.

## Acessibilidade

Skip link, landmarks semânticas, `aria-current` no seletor de idioma, texto acessível nos
botões de bandeira, `prefers-reduced-motion` respeitado e foco visível em todo elemento
interativo. Lighthouse 100 em acessibilidade, boas práticas e SEO nas duas rotas.

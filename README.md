<p align="center">
  <img src="public/abelha.svg" width="76" alt="Abelha no Balcão" />
</p>

<h1 align="center">Abelha no Balcão</h1>

<p align="center">
  Conserto de notebook, celular, computador e placa. Atendimento em PT-BR e ES com texto, voz, busca na web e mapa OpenStreetMap.
  <br />
  <a href="https://www.abelhanobalcao.com.br/pt/">Português</a>
  ·
  <a href="https://www.abelhanobalcao.com.br/es/">Español</a>
</p>

## Sobre

A home da Abelha no Balcão apresenta o serviço de conserto e manutenção de hardware e celulares do Abel, em Cafelândia - PR, com orçamento antes de abrir, garantia de 30 dias e envio por transportadora para todo o Brasil. O contato é por e-mail (`abelhashopping@gmail.com`).

- Página em PT-BR e ES com as seções Hero, O que conserto e o que reaproveito, Como funciona, Por que consertar, Perguntas diretas, cartão Dúvidas e rodapé.
- Header fixo que se oculta ao rolar para baixo e reaparece ao rolar para cima (sempre visível no topo), com transição por `transform`, retorno ao foco por teclado e respeito a `prefers-reduced-motion`.
- Hero claro com favo de mel decorativo, título preto de alto contraste e CTA em pílula para os serviços; sem botões dourados no topo.
- Rodapé com composer do chat, logo e tagline, contato por Instagram (`@abelhanobalcao`) e e-mail, copyright e botão "Termos e licença"; o cartão "Dúvidas?" (ícones de Instagram e e-mail) fica ao final da página, sem botão flutuante no mobile.
- Revelação progressiva das seções no scroll (IntersectionObserver + CSS): o conteúdo permanece visível sem JavaScript e com `prefers-reduced-motion`.
- FAQ em `<details>/<summary>` nativo, funcionando sem JavaScript.
- Chat por texto e conversa por voz com consentimento; o agente informa o e-mail quando pedem contato.
- Respostas no MiMo V2.6 Flash via OpenCode Go, com fallback para Gemini; busca via DuckDuckGo e mapa OpenStreetMap quando aplicável.
- SEO com HTML pré-renderizado em PT/ES, `LocalBusiness` e `FAQPage` em JSON-LD, sitemap, `llms.txt` e manifest atualizados.
- Interface responsiva, foco visível e alvos de toque de 48px nos botões principais.
- O card Carcaças usa uma foto de bancada de manutenção (`public/images/pecas/bancada-carcaca.webp`); o card Placas usa uma foto de placas-mãe empilhadas (`public/images/pecas/placas.webp`); a seção final (`#quem-faz`) exibe só o cartão "Dúvidas?".

> [!NOTE]
> A voz usa Gemini Live.

## Stack

- React 19 + TypeScript
- Vite 6
- Cloudflare Workers (Worker de chat e voz) e Cloudflare Pages (site estático)
- DuckDuckGo para busca web e OpenStreetMap para mapas
- Leaflet para o mapa no front-end
- Gemini Live para áudio em tempo real

## Como rodar

Requisitos: Bun 1.4.2 e Node 26.13.0.

```bash
bun install
bun run dev
```

O site fica em `http://localhost:5173/pt/` e `http://localhost:5173/es/`.

Verificações:

```bash
bun run typecheck
bun run build
bun run preview
```

### Worker

```bash
cd worker
bunx wrangler deploy
```

As chaves de API do Worker ficam configuradas nos secrets do Cloudflare, fora do repositório.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/pt/` | Home em português |
| `/es/` | Home em espanhol |
| `/case` e `/case.html` | Redirecionam para `/pt/` |

## Estrutura

```text
src/
├── components/       # nav, footer, modal legal, consentimento e mapa
├── data/             # dados do cliente e textos legais
├── hooks/            # sessão de voz e revelação no scroll
├── i18n/             # textos PT/ES
├── lib/              # cliente do Worker e helpers
├── pages/            # home e chat
├── styles/           # tokens e estilos
├── App.tsx
└── main.tsx
worker/
├── index.js          # rotas, chat e voz
├── search.js         # busca via DuckDuckGo
├── cache.js          # cache curto
└── wrangler.toml
pt/                   # entrada PT
es/                   # entrada ES
public/               # ícones, imagens e SEO
```

## Licença e conformidade

- O código do site é software livre sob a **MIT License**; o texto completo está em `LICENSE`.
- Termos de Uso, Privacidade/LGPD, créditos de imagens e licença ficam no modal **Licença e termos**, no rodapé.
- As buscas usam somente DuckDuckGo; os mapas usam somente OpenStreetMap.
- A voz exige consentimento explícito a cada abertura e informa o processamento pelo Gemini Live.
- Código-fonte: [github.com/yaknayshvydshe/abelhanobalcao](https://github.com/yaknayshvydshe/abelhanobalcao).

### Imagens

As fotos dos cards de serviços vêm do Wikimedia Commons, do NegativeSpace, do Pexels e do Unsplash. Todas foram redimensionadas e convertidas para WebP; estão em domínio público, CC0, CC BY-SA 3.0, CC BY-SA 4.0, sob a Licença Pexels ou sob a Licença Unsplash, conforme a tabela abaixo. Os créditos e links das licenças também aparecem no modal "Licença e termos" do site (seção 4. Imagens).

| Arquivo | Obra | Autor | Licença |
| --- | --- | --- | --- |
| `public/images/pecas/notebook-mac.webp` | [B&W MacBook Glowing Apple Logo](https://negativespace.co/black-white-macbook-apple-logo/) | NegativeSpace | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/images/pecas/iphone.webp` | [iPhone 17 Pro (2025-12-28)](https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_(2025-12-28).jpg) | Olgierd Rudak | CC0 |
| `public/images/pecas/desktop-escritorio.webp` | [Contemporary workplace with office supplies and computer](https://www.pexels.com/photo/contemporary-workplace-with-office-supplies-and-computer-6177594/) | Cup of Couple | [Licença Pexels](https://www.pexels.com/license/) |
| `public/images/pecas/placas.webp` | [Stack of motherboards at Shenzhen Huaqiang Electronic World](https://commons.wikimedia.org/wiki/File:Stack_of_motherboards_at_Shenzhen_Huaqiang_Electronic_World.jpg) | Benlisquare | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/images/pecas/bancada-carcaca.webp` | [Os componentes do iPhone são desmontados em um tapete azul](https://unsplash.com/photos/iphone-components-are-disassembled-on-a-blue-mat-8MCqpmAtBs0) | Fotografia Lui Vlad | [Licença Unsplash](https://unsplash.com/license) |
| `public/images/pecas/router-starlink.webp` | [Starlink Router](https://commons.wikimedia.org/wiki/File:Starlink_Router.jpg) | Xynorath | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |

As imagens em CC BY-SA 3.0 e CC BY-SA 4.0 foram recortadas/redimensionadas e convertidas para WebP (modificação) e seguem sob a mesma licença, com os créditos acima e no modal legal.

## Deploy

Site (Cloudflare Pages):

```bash
bun run build
bunx wrangler pages deploy dist
```

Worker:

```bash
cd worker
bunx wrangler deploy
```

Release Production: [www.abelhanobalcao.com.br](https://www.abelhanobalcao.com.br/pt/).

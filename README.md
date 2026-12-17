<p align="center">
  <img src="public/abelha.svg" width="76" alt="Abelha no Balcão" />
</p>

<h1 align="center">Abelha no Balcão</h1>

<p align="center">
  Conserto de notebook, celular, computador e placa. Atendimento em PT-BR e ES com WhatsApp, texto, voz, busca na web e mapa OpenStreetMap.
  <br />
  <a href="https://www.abelhanobalcao.com.br/pt/">Português</a>
  ·
  <a href="https://www.abelhanobalcao.com.br/es/">Español</a>
</p>

## Sobre

A home da Abelha no Balcão apresenta o serviço de conserto e manutenção de hardware e celulares do Abel, em Cafelândia - PR, com orçamento antes de abrir, garantia de 30 dias por escrito e envio por transportadora para todo o Brasil. O contato principal é por WhatsApp (`https://wa.me/5545998073797`) e e-mail (`abelhashopping@gmail.com`).

- Página em PT-BR e ES com as seções Hero, O que conserto e o que reaproveito, Como funciona, Por que consertar, Perguntas diretas, Quem faz (com o cartão Dúvidas) e rodapé.
- Header fixo que se oculta ao rolar para baixo e reaparece ao rolar para cima (sempre visível no topo), com transição por `transform`, retorno ao foco por teclado e respeito a `prefers-reduced-motion`.
- Hero claro com favo de mel decorativo, título preto de alto contraste e CTA em pílula para os serviços; sem botões dourados no topo.
- Rodapé com composer do chat, logo e tagline, contato por Instagram (`@abelhanobalcao`) e e-mail, copyright e Termos e licença com última atualização; cartão "Dúvidas?" ao final de Quem faz com links para Instagram e WhatsApp; botão flutuante de WhatsApp no mobile.
- Revelação progressiva das seções no scroll (IntersectionObserver + CSS): o conteúdo permanece visível sem JavaScript e com `prefers-reduced-motion`.
- FAQ em `<details>/<summary>` nativo, funcionando sem JavaScript.
- Chat por texto e conversa por voz com consentimento; o agente informa WhatsApp e e-mail quando pedem contato.
- Respostas no MiMo V2.6 Flash via OpenCode Go, com fallback para Gemini; busca via SearXNG/DuckDuckGo e mapa OpenStreetMap quando aplicável.
- SEO com HTML pré-renderizado em PT/ES, `LocalBusiness` e `FAQPage` em JSON-LD, sitemap, `llms.txt` e manifest atualizados.
- Interface responsiva, foco visível e alvos de toque de 48px nos botões principais.
- A seção "Quem faz" usa uma foto de bancada de manutenção de celular (`public/images/abel-bancada.webp`).

> [!NOTE]
> A voz usa Gemini Live. As chaves de Gemini e OpenCode ficam apenas nos secrets do Cloudflare Worker.

## Stack

- React 19 + TypeScript
- Vite 6
- Cloudflare Workers
- SearXNG/DuckDuckGo para busca web e OpenStreetMap/Nominatim/Photon para localização aproximada
- Leaflet para o mapa no front-end
- Gemini Live para áudio em tempo real
- Vercel para o site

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

Configure os secrets e variáveis do Worker:

```bash
bunx wrangler secret put GEMINI_API_KEY
bunx wrangler secret put OPENCODE_API_KEY
```

- `GEMINI_API_KEY`: voz e fallback do chat.
- `OPENCODE_API_KEY`: chat por texto no MiMo.
- `SEARXNG_URLS` (opcional, variável): lista separada por vírgula de instâncias SearXNG com `format=json` habilitado. Se vazia ou se todas falharem, a busca usa o DuckDuckGo HTML.
- `GEOCODE_UA` (variável): User-Agent identificável exigido pelo Nominatim (padrão no `wrangler.toml`).

> [!IMPORTANT]
> Nunca coloque essas chaves em variáveis `VITE_*` ou no bundle do cliente.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/pt/` | Home em português |
| `/es/` | Home em espanhol |
| `/case` e `/case.html` | Redirecionam para `/pt/` |

## Endpoints do Worker

| Método | Rota | Uso |
| --- | --- | --- |
| `GET` | `/health` | Status do serviço |
| `POST` | `/chat` | Chat por texto |
| `GET` | `/voice/token` | Token efêmero do Gemini Live |
| `GET`/`POST` | `/search` | Busca na web via SearXNG com fallback DuckDuckGo (`GET ?q=&lang=` ou `POST {query, lang}`); devolve resultados, mapa OSM e atribuição |
| `GET`/`POST` | `/nearby` | Devolve a cidade aproximada pelo IP (`request.cf`) com geocoding OSM (`city`, `lat`, `lon`, `label`, `attribution`) |

> [!NOTE]
> As buscas usam apenas snippets (sem baixar páginas) e são cacheadas por 10 minutos (Cache API quando disponível e fallback em memória no isolate); o geocoding fica em cache por 30 minutos. O Nominatim público exige User-Agent identificável e é chamado no máximo uma vez por segundo por isolate.

## Estrutura

```text
src/
├── components/       # nav, footer, modal legal e consentimento
├── hooks/            # sessão de voz
├── i18n/             # textos PT/ES
├── lib/              # cliente do Worker e helpers
├── pages/            # home
├── styles/           # tokens, glass e estilos do chat
├── App.tsx
└── main.tsx
worker/
├── index.js          # rotas, chat e voz
├── search.js         # SearXNG + fallback DuckDuckGo
├── geocode.js        # Nominatim + fallback Photon e cidade por IP
├── cache.js          # cache curto (Cache API)
└── wrangler.toml
pt/                   # entrada PT
es/                   # entrada ES
public/               # ícones, imagens e SEO
```

## Licença e conformidade

- O código do site é software livre sob a **MIT License**; o texto completo está em `LICENSE`.
- Termos de Uso, Privacidade/LGPD, créditos de imagens e licença ficam no modal **Licença e termos**, no rodapé.
- A voz exige consentimento explícito a cada abertura e informa o processamento pelo Gemini Live.
- Código-fonte: [github.com/yaknayshvydshe/abelhanobalcao](https://github.com/yaknayshvydshe/abelhanobalcao).

### Imagens

As fotos dos cards de serviços e da seção "Quem faz" vêm do Wikimedia Commons, do WordPress Photo Directory, do NegativeSpace e do Pexels. Todas foram redimensionadas e convertidas para WebP; estão em domínio público, CC0, CC BY-SA 3.0 ou sob a Licença Pexels, conforme a tabela abaixo. Os créditos e links das licenças também aparecem no modal "Licença e termos" do site (seção 4. Imagens).

| Arquivo | Obra | Autor | Licença |
| --- | --- | --- | --- |
| `public/images/pecas/notebook-mac.webp` | [B&W MacBook Glowing Apple Logo](https://negativespace.co/black-white-macbook-apple-logo/) | NegativeSpace | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `public/images/pecas/iphone.webp` | [iPhone 17 Pro (2025-12-28)](https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_(2025-12-28).jpg) | Olgierd Rudak | CC0 |
| `public/images/pecas/desktop-escritorio.webp` | [Contemporary workplace with office supplies and computer](https://www.pexels.com/photo/contemporary-workplace-with-office-supplies-and-computer-6177594/) | Cup of Couple | [Licença Pexels](https://www.pexels.com/license/) |
| `public/images/pecas/motherboard.webp` | [Apple MacBook 2007 Motherboard](https://commons.wikimedia.org/wiki/File:Apple-MacBook-2007-Motherboard.jpg) | Evan-Amos | Domínio público |
| `public/images/pecas/casing.webp` | [Part of an iPhone 7 disassembled](https://wordpress.org/photos/photo/83364ddf4c/) | Jamie Blomerus | CC0 |
| `public/images/pecas/router-starlink.webp` | [Starlink Router](https://commons.wikimedia.org/wiki/File:Starlink_Router.jpg) | Xynorath | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `public/images/abel-bancada.webp` | [Smartphone Repair Tools on a Workbench](https://www.pexels.com/photo/smartphone-repair-tools-on-a-workbench-31862953/) | Fotografia Lui Vlad | [Licença Pexels](https://www.pexels.com/license/) |

As imagens em CC BY-SA 3.0 foram recortadas/redimensionadas e convertidas para WebP (modificação) e seguem sob a mesma licença, com os créditos acima e no modal legal.

## Segurança

- CORS restrito ao domínio de produção, previews da Vercel e localhost.
- Rate limit de 30 requisições por minuto para chat e voz; 5 por minuto para `/search`; 10 por minuto para `/nearby`.
- Limites de 4.000 caracteres por mensagem e 200 por busca textual.
- A localização é apenas a cidade aproximada (consulta ou IP) e não são armazenadas coordenadas de GPS.
- Headers de segurança no Vercel: HSTS (`max-age=63072000; includeSubDomains`), `nosniff`, referrer policy, frame options, COOP e permissions policy.
- Nenhuma chave de API é enviada ao cliente.

## Deploy

Site:

```bash
vercel --prod
```

Worker:

```bash
cd worker
bunx wrangler deploy
```

Alpha Tests: [www.abelhanobalcao.com.br](https://www.abelhanobalcao.com.br/pt/).

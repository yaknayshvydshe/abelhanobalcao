<p align="center">
  <img src="public/abelha.svg" width="76" alt="Abelha no Balcão" />
</p>

<h1 align="center">Abelha no Balcão</h1>

<p align="center">
  Atendimento em PT-BR e ES com texto, voz, busca na web e mapa OpenStreetMap.
  <br />
  <a href="https://www.abelhanobalcao.com.br/pt/">Português</a>
  ·
  <a href="https://www.abelhanobalcao.com.br/es/">Español</a>
</p>

## Sobre

A home da Abelha no Balcão apresenta o serviço de conserto e manutenção de hardware e celulares, com foco em reparo e reaproveitamento de peças em bom estado. A compra de equipamentos parados entra como apoio ao serviço, e robótica e eletrônica aparecem como conteúdo e experimentação.

- Página em PT-BR e ES com seções de peças atendidas, serviço, conceito, vantagens, perguntas frequentes e contato.
- Chat por texto no desktop e conversa por voz no celular.
- Respostas no MiMo V2.6 Flash via OpenCode Go, com fallback para Gemini.
- Busca na web via SearXNG (instâncias configuráveis) com fallback automático para DuckDuckGo HTML, integrada às respostas de texto e voz.
- Respostas de busca citam as fontes (título, link e trecho) usando apenas snippets, sem baixar as páginas dos resultados.
- Preços com o menor valor encontrado no Buscapé.
- Cidade aproximada do usuário ou da consulta no mapa OpenStreetMap (Leaflet + tiles OSM), com geocoding via Nominatim e fallback Photon.
- Indicadores “Pesquisando…” e “Localizando…” com efeitos sonoros discretos nas buscas e na abertura/fechamento da voz.
- Interface responsiva com superfícies de vidro, foco visível e alvos de toque de 44px.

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
- Termos de Uso, Privacidade/LGPD e licença ficam no modal **Termos de uso**, no rodapé.
- A voz exige consentimento explícito a cada abertura e informa o processamento pelo Gemini Live.
- Código-fonte: [github.com/yaknayshvydshe/abelhanobalcao](https://github.com/yaknayshvydshe/abelhanobalcao).

### Imagens

As fotos das seções de peças e vantagens vêm do Wikimedia Commons, foram convertidas para WebP e estão em domínio público ou sob CC0 (sem exigência de atribuição, creditadas abaixo por transparência).

| Arquivo | Obra | Autor | Licença |
| --- | --- | --- | --- |
| `public/images/pecas/notebook.webp` | [Late 2010 MacBook Air](https://commons.wikimedia.org/wiki/File:Late_2010_MacBook_Air.jpg) | Alejandro Escamilla | CC0 |
| `public/images/pecas/iphone.webp` | [IPhone 6s, iPhone 8 plus and iPhone X](https://commons.wikimedia.org/wiki/File:IPhone_6s,_iPhone_8_plus_and_iPhone_X.jpg) | freestocks.org | CC0 |
| `public/images/pecas/mouse.webp` | [Hoco-gm29-wireless-1](https://commons.wikimedia.org/wiki/File:Hoco-gm29-wireless-1.jpg) | I13Robin | CC0 |
| `public/images/pecas/microcontroller.webp` | [Arduino Uno board](https://commons.wikimedia.org/wiki/File:Arduino_Uno_board.jpg) | JrawX | CC0 |
| `public/images/pecas/casing.webp` | [Nokia e71 apart front](https://commons.wikimedia.org/wiki/File:Nokia_e71_apart_front.JPG) | Joikka | Domínio público |
| `public/images/pecas/remote-control.webp` | [Remote controllers](https://commons.wikimedia.org/wiki/File:Remote_controllers.jpg) | ProjectManhattan | CC0 |
| `public/images/pecas/sensor.webp` | [GL5528 photoresistors 02](https://commons.wikimedia.org/wiki/File:GL5528_photoresistors_02.jpg) | Retired electrician | CC0 |
| `public/images/pecas/printer.webp` | [Commodore Matrixdrucker MPS-803](https://commons.wikimedia.org/wiki/File:Commodore_Matrixdrucker_MPS-803.jpg) | RetroK | CC0 |
| `public/images/vantagens/savings.webp` | [Graphic-1606688 1280](https://commons.wikimedia.org/wiki/File:Graphic-1606688_1280.png) | janjf93 | CC0 |
| `public/images/vantagens/nature.webp` | [Blue Spruce shoots in cupped hands](https://commons.wikimedia.org/wiki/File:Blue_Spruce_shoots_in_cupped_hands,_Ukraine_(Unsplash).jpg) | Jean Lakosnyk | CC0 |
| `public/images/vantagens/repair.webp` | [Sharp Optonica SA-2121H receiver on the bench 03](https://commons.wikimedia.org/wiki/File:Sharp_Optonica_SA-2121H_receiver_on_the_bench_03.jpg) | Retired electrician | CC0 |
| `public/images/vantagens/donation.webp` | [Donation to a basic school](https://commons.wikimedia.org/wiki/File:Donation_to_a_basic_school.jpg) | Asamoah Daniel Kwame Oware | CC0 |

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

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

A home da Abelha no Balcão apresenta o serviço de conserto e manutenção de hardware e celulares, com foco em reparo e reaproveitamento de peças em bom estado. A compra de equipamentos parados entra como apoio ao serviço.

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

As fotos das seções de peças e vantagens vêm do Wikimedia Commons, do WordPress Photo Directory e do Flickr. Todas foram redimensionadas e convertidas para WebP, com recortes e, em `nature.webp`, composição de duas imagens; estão em domínio público, CC0 ou CC BY-SA, conforme a tabela abaixo. Os créditos e links das licenças também aparecem no modal "Licença e termos" do site.

| Arquivo | Obra | Autor | Licença |
| --- | --- | --- | --- |
| `public/images/pecas/notebook.webp` | [MacBook Air](https://commons.wikimedia.org/wiki/File:Macbook_Air.jpeg) | 嘉傑 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `public/images/pecas/iphone.webp` | [iPhone 17 Pro (2025-12-28)](https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_(2025-12-28).jpg) | Olgierd Rudak | CC0 |
| `public/images/pecas/desktop.webp` | [My Home Office (2020)](https://www.flickr.com/photos/49243838@N00/49517006647) | Ted Mielczarek | CC0 |
| `public/images/pecas/motherboard.webp` | [Apple MacBook 2007 Motherboard](https://commons.wikimedia.org/wiki/File:Apple-MacBook-2007-Motherboard.jpg) | Evan-Amos | Domínio público |
| `public/images/pecas/casing.webp` | [Part of an iPhone 7 disassembled](https://wordpress.org/photos/photo/83364ddf4c/) | Jamie Blomerus | CC0 |
| `public/images/pecas/remote-control.webp` | [Remote controllers](https://commons.wikimedia.org/wiki/File:Remote_controllers.jpg) | ProjectManhattan | CC0 |
| `public/images/pecas/sensor.webp` | [GL5528 photoresistors 02](https://commons.wikimedia.org/wiki/File:GL5528_photoresistors_02.jpg) | Retired electrician | CC0 |
| `public/images/pecas/printer.webp` | [Commodore Matrixdrucker MPS-803](https://commons.wikimedia.org/wiki/File:Commodore_Matrixdrucker_MPS-803.jpg) | RetroK | CC0 |
| `public/images/vantagens/savings.webp` | [Graphic-1606688 1280](https://commons.wikimedia.org/wiki/File:Graphic-1606688_1280.png) | janjf93 | CC0 |
| `public/images/vantagens/nature.webp` | [Quartz crystal (11929669495)](https://commons.wikimedia.org/wiki/File:Quartz_crystal_(11929669495).jpg) + [LLDPE](https://commons.wikimedia.org/wiki/File:LLDPE.jpg) | James Petts (CC BY-SA 2.0) + Cjp24 (domínio público) | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) (composta) |
| `public/images/vantagens/repair.webp` | [Sharp Optonica SA-2121H receiver on the bench 03](https://commons.wikimedia.org/wiki/File:Sharp_Optonica_SA-2121H_receiver_on_the_bench_03.jpg) | Retired electrician | CC0 |
| `public/images/vantagens/donation.webp` | [Renewable energy park](https://commons.wikimedia.org/wiki/File:Renewable_energy_park.jpg) | hpgruesen | CC0 |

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

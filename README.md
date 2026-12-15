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

A home da Abelha no Balcão é um agente de atendimento para quem quer construir sites, marketplaces e automações. A conversa começa pela pergunta do usuário, sem roteiro de vendas.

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

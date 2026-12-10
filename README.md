<p align="center">
  <img src="public/abelha.svg" width="76" alt="Abelha no Balcão" />
</p>

<h1 align="center">Abelha no Balcão</h1>

<p align="center">
  Atendimento em PT-BR e ES com texto, voz, busca na web, Google Lens e TikTok.
  <br />
  <a href="https://www.abelhanobalcao.com.br/pt/">Português</a>
  ·
  <a href="https://www.abelhanobalcao.com.br/es/">Español</a>
</p>

## Sobre

A home da Abelha no Balcão é um agente de atendimento para quem quer construir sites, marketplaces e automações. A conversa começa pela pergunta do usuário, sem roteiro de vendas.

- Chat por texto no desktop e conversa por voz no celular.
- Respostas no MiMo V2.6 Flash via OpenCode Go, com fallback para Gemini.
- Busca na web via DuckDuckGo integrada às respostas de texto e voz.
- Preços com o menor valor encontrado no Buscapé e lugares próximos via Google Maps.
- Indicadores “Pesquisando…” e “Localizando…” com efeitos sonoros discretos nas buscas e na abertura/fechamento da voz.
- Busca por imagem via Google Lens com endpoint mantido, sem botão no layout no momento.
- Endpoint de busca de vídeos públicos no TikTok via Monid.
- Interface responsiva com superfícies de vidro, foco visível e alvos de toque de 44px.

> [!NOTE]
> A voz usa Gemini Live. As chaves de Gemini, OpenCode e Monid ficam apenas nos secrets do Cloudflare Worker.

## Stack

- React 19 + TypeScript
- Vite 6
- Cloudflare Workers
- Monid: DuckDuckGo, Google Lens, Google Maps e TikTok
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

Configure os secrets do Worker:

```bash
bunx wrangler secret put GEMINI_API_KEY
bunx wrangler secret put OPENCODE_API_KEY
bunx wrangler secret put MONID_API_KEY
```

- `GEMINI_API_KEY`: voz e fallback do chat.
- `OPENCODE_API_KEY`: chat por texto no MiMo.
- `MONID_API_KEY`: DuckDuckGo, Google Lens e TikTok.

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
| `POST` | `/search` | Busca na web via DuckDuckGo |
| `POST` | `/nearby` | Busca lugares próximos no Google Maps com as coordenadas do aparelho |
| `POST` | `/lens` | Inicia busca por imagem no Google Lens |
| `GET` | `/lens/status?runId=` | Consulta o resultado do Lens |
| `POST` | `/tiktok` | Busca vídeos públicos no TikTok |

> [!NOTE]
> As buscas consomem saldo Monid: DuckDuckGo custa cerca de US$ 0,015 por chamada, Google Maps cerca de US$ 0,00015 por busca de lugares e Google Lens cerca de US$ 0,01 por imagem. O endpoint de TikTok usa a camada gratuita.

## Estrutura

```text
src/
├── components/       # nav, footer, splash e consentimento
├── hooks/            # sessão de voz
├── i18n/             # textos PT/ES
├── lib/              # cliente do Worker e helpers
├── pages/            # home
├── styles/           # tokens, glass e estilos do chat
├── App.tsx
└── main.tsx
worker/
├── index.js          # chat, voz, busca, Lens e TikTok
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
- Rate limit de 30 requisições por minuto para chat, voz e status; 5 por minuto para as buscas pagas (`/search` e início do `/lens`); 10 por minuto para `/nearby`.
- Limites de 4.000 caracteres por mensagem, 500 por busca textual, 200 por busca de lugares e 1,5 MB por imagem no Lens.
- As coordenadas de GPS são usadas apenas para consultar lugares próximos e não são armazenadas.
- Headers de segurança no Vercel: `nosniff`, referrer policy, frame options, COOP e permissions policy.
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

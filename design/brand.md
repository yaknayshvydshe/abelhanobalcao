# Marca Beeletronic — gosto, tokens e regras

Extraído do site publicado em 01/12/2026 e da revisão de interface. Serve para
qualquer tela nova: se a peça não couber aqui, a peça está errada, não o guia.

## 1. O que a marca é

API de catálogo para loja de moda e calçado. O produto pega o texto do lojista e
devolve catálogo, descrição e página — **sem inventar preço, estoque ou
disponibilidade**. A marca fala como ferramenta de trabalho: curta, concreta,
sem entusiasmo de agência.

## 2. Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#0a0a0b` | fundo padrão |
| `--panel` | `#121214` | superfície de card e composer |
| `--line` | `#26262a` | borda de 1 px, divisor |
| `--ink` | `#edeae4` | texto principal |
| `--muted` | `#98958f` | texto secundário e rótulo |
| `--accent` | `#fedd24` | **único** acento: foco, selo, dado vivo |

Regras: um acento só; amarelo nunca em parágrafo inteiro; nada de gradiente,
sombra colorida, vidro ou neon. Contraste de texto ≥ 4,5:1; rótulo em mono.

## 3. Tipografia

- Sans: `Inter Tight` (fallback Inter, system-ui). Título com `letter-spacing`
  negativo (-0,02 a -0,04em) e peso 700–800.
- Mono: `ui-monospace` para rótulo, modelo, código, número de versão.
- Escala: `--step-0` 0,95–1rem; `--step-1` 1,05–1,25; `--step-2` 1,4–2;
  `--step-3` 2–3,5; `--step-4` 2,6–5,5. Um título ocupa no máximo 2 linhas em
  390 px.
- Caixa alta só em rótulo curto, com `letter-spacing` 0,12–0,18em.

## 4. Espaço, forma e movimento

- Grid de 12 colunas, largura máxima 1180 px, gutter de 16–24 px.
- Raio: 0 em faixa e divisor; 10 px em campo; 16 px em card; 999 px só em
  pílula. Não misture três raios na mesma tela.
- Borda de 1 px `--line`; sem sombra pesada. A hierarquia vem do espaço, não do
  efeito.
- Movimento: 120–240 ms, `ease-out`; uma entrada por tela. Sem bounce, sem
  parallax decorativo, sem autoplay com som. Respeite
  `prefers-reduced-motion`.

## 5. Escrita

- Frase curta, verbo no presente, sujeito claro. "Sai catálogo, texto e página."
- Prova no lugar de adjetivo: número, limite, exemplo. Nunca "revolucionário",
  "poderoso", "líder".
- Sempre dizer o que o produto **não** faz: não inventa preço, não confirma
  estoque, não publica sem revisão.
- Português e espanhol com o mesmo comprimento; não traduza ao pé da letra.

## 6. Proibido

- Marca de terceiro em texto, metadado ou imagem.
- Alegação de saúde, superlativo sem prova, urgência falsa, avaliação falsa.
- Depoimento inventado ou pessoa real clonada.
- "Pronta entrega", "disponível no seu número", "original" sem prova.
- Preço, desconto ou condição que não esteja na fonte única.

## 7. O que toda tela precisa ter

1. Uma ideia por dobra; o produto aparece antes da explicação.
2. O selo do modelo em **um** nome: `bee-1.0-flash`.
3. Rodapé com marca, Privacidade, Termos e seletor de idioma. Nada de resíduo
   em outro idioma, link de repositório ou handle pessoal no produto.
4. Estado de carregando, erro, cota e sem sessão desenhado — não só o caminho
   feliz.
5. Em 390 px: sem rolagem horizontal, alvo de toque ≥ 44 px, título legível sem
   zoom.

## 8. Como propor uma variante

Uma variante muda **composição**, não a marca. Copie `design/variants/index.html`,
mantenha os tokens e a escrita, e mude só a hierarquia (split, centrado,
técnico). A escolha é do proprietário; a produção só muda depois do OK.

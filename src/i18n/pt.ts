import type { Dict } from '@/i18n/types'

export const pt: Dict = {
  locale: 'pt',
  htmlLang: 'pt-BR',
  meta: {
    title: 'Abelha Shopping - Beeletronic',
    description:
      'Agência de sites, reparo de eletrônicos e soluções em software. Vitrines rápidas, checkouts transparentes e APIs tipadas.',
  },
  skip: 'Pular para o conteúdo',
  nav: {
    home: 'Início',
  },
  lang: {
    pt: 'Português (Brasil)',
    en: 'English (United States)',
  },
  hero: {
    title: 'A melhor forma de prever o futuro é ',
    accent: 'criá-lo.',
    lead:
      'Front-end e edge com TypeScript. Construo vitrines rápidas, checkouts transparentes e APIs tipadas que aguentam tráfego real — sem framework pesado no caminho.',
  },
  metrics: [
    { value: '3', label: 'projetos no ar' },
    { value: '1', label: 'arquivado · 2024' },
    { value: '1.176', label: 'mídias indexadas' },
    { value: '8', label: 'testes de paridade' },
  ],
  work: {
    eyebrow: 'trabalho selecionado / 2024 — 2026',
    title: 'Três no ar, um arquivado',
    lead:
      'Cada um com um problema diferente: vender, ser encontrado, organizar acervo. Os três primeiros respondem hoje — o quarto saiu do ar e o código continua aberto.',
    live: 'ver no ar',
    repo: 'código',
    roleLabel: 'função',
    stackLabel: 'Stack de',
  },
  case: {
    eyebrow: 'estudo de caso / new tenis store',
    title: 'Como manter preço e cobrança em paridade',
    lead:
      'O risco de um marketplace é o cliente pagar um valor e a loja registrar outro. A arquitetura foi desenhada para tornar essa divergência estruturalmente improvável.',
    diagram: `navegador
   │  POST /api/orders  (mesma origem)
   ▼
worker vitrine ──proxy──▶ worker API ──▶ D1
                              │
                              ├─▶ Mercado Pago (cobrança)
                              └─▶ Melhor Envio (frete)
                                     │
                    webhook ◀────────┘  assinatura + idempotência`,
    caption:
      'Superfície pública mínima: a API só aceita origem da loja e não confia em valor enviado pelo cliente.',
    decisions: [
      {
        title: 'Preço nunca vem do cliente',
        body: 'O valor cobrado sai exclusivamente do catálogo gerado no build. O front só envia produto, tamanho e forma de pagamento — divergência entre anunciado e cobrado deixa de ser possível.',
      },
      {
        title: 'Dois Workers, uma origem',
        body: 'A vitrine faz proxy de /api/*. Isso mata preflight de CORS, evita bloqueio de cookies no Safari iOS e dá um domínio canônico para o Mercado Pago entregar webhook.',
      },
      {
        title: 'Webhook idempotente por assinatura',
        body: 'Cada evento é validado por assinatura e gravado em webhook_events antes de qualquer efeito. Notificação repetida não duplica pedido nem move status duas vezes.',
      },
      {
        title: 'Reconciliação como fallback',
        body: 'Se o webhook atrasa, a consulta de status reconcilia direto na API do Mercado Pago. O pedido nunca fica preso esperando uma notificação que não veio.',
      },
      {
        title: 'Teste que compara tela e cobrança',
        body: 'A suíte pré-deploy cruza o total calculado no front com o total gerado pela API, além de validar paridade de catálogo, taxas e frete fixo por CEP.',
      },
    ],
    foot: 'Resultado: checkout completo em uma única origem, com Pix, boleto, débito e crédito em até 3x — e um pedido que nunca fica órfão.',
  },
  footer: {
    badge: 'Conexão HTTPS · TLS 1.3',
    links: 'Perfis',
  },
  projects: {
    'new-tenis-store': {
      kind: 'Marketplace e checkout transparente',
      summary:
        'Loja de calçados em produção. Vitrine estática servida na borda e API em TypeScript strict com Mercado Pago, cotação de frete e persistência em D1.',
      role: 'Arquitetura, front-end, API e integrações',
      highlights: [
        'Checkout transparente sem sair do domínio da loja',
        'Preço com fonte única, vindo do catálogo gerado no build',
        'Webhooks com verificação de assinatura e idempotência',
      ],
    },
    'mecanica-alvorada': {
      kind: 'Site de serviços automotivos',
      summary:
        'Site institucional para oficina mecânica em Cafelândia. Serviços, contato direto por WhatsApp e carregamento rápido em conexão ruim.',
      role: 'Design e implementação',
      highlights: [
        'Página única com hierarquia de serviço clara',
        'Contato a um toque, sem formulário morto',
        'Peso reduzido para conexão móvel',
      ],
    },
    'through-the-years': {
      kind: 'Galeria pessoal de fotos e vídeos',
      summary:
        'Acervo próprio com 1.176 mídias, filtro por cidade e data, thumbnails geradas no build e paginação incremental.',
      role: 'Pipeline de mídia e interface',
      highlights: [
        'Thumbnails e metadados gerados fora do runtime',
        'Filtro por cidade com estado na URL',
        'Carregamento incremental por bloco',
      ],
    },
    'vermelho-celestial': {
      kind: 'Landing page e catálogo de moda íntima',
      summary:
        'Identidade editorial, catálogo e navegação mobile-first em HTML e CSS puro, sem build.',
      role: 'Design e implementação',
      highlights: [
        'Direção de arte editorial aplicada à vitrine',
        'Navegação mobile-first com CSS puro',
        'Base de código sem dependências',
      ],
      archived: 'domínio saiu do ar; código aberto segue no GitHub',
    },
  },
}

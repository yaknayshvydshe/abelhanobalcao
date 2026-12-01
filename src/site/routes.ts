import type { Locale } from '@/i18n/types'

export type PageKey = 'home' | 'api' | 'precos' | 'docs' | 'app' | 'entrar'

const segment: Record<PageKey, string> = {
  home: '',
  api: 'api',
  precos: 'precos',
  docs: 'docs',
  app: 'app',
  entrar: 'entrar',
}

export const pageHref = (locale: Locale, page: PageKey): string =>
  page === 'home' ? `/${locale}/` : `/${locale}/${segment[page]}`

const known: readonly PageKey[] = ['api', 'precos', 'docs', 'app', 'entrar']

export function currentPage(pathname: string): PageKey {
  const [, , second] = pathname.split('/')
  const match = known.find((page) => segment[page] === second)
  return match ?? 'home'
}

export const pageMeta: Record<PageKey, Record<Locale, { title: string; description: string }>> = {
  home: {
    pt: {
      title: 'Abelha Shopping - Beeletronic',
      description:
        'Agência de sites, reparo de eletrônicos e soluções em software. Beeletronic API: LLM para catálogo de moda e calçado.',
    },
    en: {
      title: 'Abelha Shopping - Beeletronic',
      description:
        'Website agency, electronics repair and software solutions. Beeletronic API: an LLM for fashion and footwear catalogues.',
    },
  },
  api: {
    pt: {
      title: 'Beeletronic API — LLM para catálogo',
      description:
        'Três endpoints para descrever produto, gerar SEO e responder review. A IA nunca gera preço.',
    },
    en: {
      title: 'Beeletronic API — LLM for catalogue copy',
      description:
        'Three endpoints to describe a product, generate SEO and answer reviews. The model never generates a price.',
    },
  },
  precos: {
    pt: {
      title: 'Preços — Beeletronic API',
      description: 'Quatro planos, R$ 9,90 no primeiro mês do Starter. Cota por requisição e por token.',
    },
    en: {
      title: 'Pricing — Beeletronic API',
      description: 'Four plans, R$ 9.90 in the first Starter month. Quota by request and by token.',
    },
  },
  docs: {
    pt: {
      title: 'Documentação — Beeletronic API',
      description: 'Quickstart, autenticação por chave, endpoints, erros e limites.',
    },
    en: {
      title: 'Documentation — Beeletronic API',
      description: 'Quickstart, key authentication, endpoints, errors and limits.',
    },
  },
  app: {
    pt: { title: 'Painel — Beeletronic API', description: 'Chaves, uso, plano e faturas do workspace.' },
    en: { title: 'Dashboard — Beeletronic API', description: 'Workspace keys, usage, plan and invoices.' },
  },
  entrar: {
    pt: { title: 'Entrar — Beeletronic API', description: 'Acesso por link mágico, sem senha.' },
    en: { title: 'Sign in — Beeletronic API', description: 'Passwordless access by magic link.' },
  },
}

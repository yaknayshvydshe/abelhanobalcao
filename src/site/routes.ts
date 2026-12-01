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
    es: {
      title: 'Abelha Shopping - Beeletronic',
      description:
        'Agencia de sitios web, reparación de electrónica y soluciones de software. Beeletronic API: LLM para catálogo de moda y calzado.',
    },
  },
  api: {
    pt: {
      title: 'Beeletronic API — LLM para catálogo',
      description:
        'Três endpoints para descrever produto, gerar SEO e responder review. A IA nunca gera preço.',
    },
    es: {
      title: 'Beeletronic API — LLM para catálogo',
      description:
        'Tres endpoints para describir un producto, generar SEO y responder reseñas. El modelo nunca genera un precio.',
    },
  },
  precos: {
    pt: {
      title: 'Preços — Beeletronic API',
      description: 'Quatro planos, R$ 9,90 no primeiro mês do Starter. Cota por requisição e por token.',
    },
    es: {
      title: 'Precios — Beeletronic API',
      description: 'Cuatro planes, R$ 9,90 el primer mes del Starter. Cuota por petición y por token.',
    },
  },
  docs: {
    pt: {
      title: 'Documentação — Beeletronic API',
      description: 'Quickstart, autenticação por chave, endpoints, erros e limites.',
    },
    es: {
      title: 'Documentación — Beeletronic API',
      description: 'Inicio rápido, autenticación por clave, endpoints, errores y límites.',
    },
  },
  app: {
    pt: { title: 'Painel — Beeletronic API', description: 'Chaves, uso, plano e faturas do workspace.' },
    es: { title: 'Panel — Beeletronic API', description: 'Claves, uso, plan y facturas del workspace.' },
  },
  entrar: {
    pt: { title: 'Entrar — Beeletronic API', description: 'Acesso por link mágico, sem senha.' },
    es: { title: 'Entrar — Beeletronic API', description: 'Acceso sin contraseña por enlace mágico.' },
  },
}

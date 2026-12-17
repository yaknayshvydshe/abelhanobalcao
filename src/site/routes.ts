import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Conserto de notebook, celular e placa — Abelha no Balcão',
      description:
        'Conserto de notebook, celular, computador e placa. Recebo por transportadora para todo o Brasil. Orçamento antes de abrir, garantia de 30 dias.',
    },
    es: {
      title: 'Arreglo de notebook, celular y placa — Abelha no Balcão',
      description:
        'Arreglo de notebook, celular, computadora y placa. Recibo por transportadora a todo Brasil. Presupuesto antes de abrir, garantía de 30 días.',
    },
  },
}

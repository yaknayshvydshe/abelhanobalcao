import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Abelha no Balcão | Upcycling de eletrônicos',
      description:
        'Upcycling de eletrônicos no Abelha no Balcão: reaproveitamento de notebooks antigos, iPhones e reparos básicos, com menos descarte e mais economia.',
    },
    es: {
      title: 'Abelha no Balcão | Upcycling de electrónicos',
      description:
        'Upcycling de electrónicos en Abelha no Balcão: reutilización de portátiles antiguos, iPhones y reparaciones básicas, con menos residuos y más ahorro.',
    },
  },
}

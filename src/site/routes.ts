import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Abelha no Balcão | Upcycling de eletrônicos',
      description:
        'Upcycling de eletrônicos no Abelha no Balcão: compramos sucata eletrônica, notebooks e iPhones parados para dar a eles uma nova vida.',
    },
    es: {
      title: 'Abelha no Balcão | Upcycling de electrónicos',
      description:
        'Upcycling de electrónicos en Abelha no Balcão: compramos chatarra electrónica, portátiles e iPhones parados para darles una nueva vida.',
    },
  },
}

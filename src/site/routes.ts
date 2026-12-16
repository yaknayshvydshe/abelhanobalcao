import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Abelha no Balcão | Upcycling de eletrônicos',
      description:
        'Upcycling de eletrônicos no Abelha no Balcão: reaproveitamos sucata, lixo eletrônico e peças descartadas, como notebooks, iPhones, motores e sensores.',
    },
    es: {
      title: 'Abelha no Balcão | Upcycling de electrónicos',
      description:
        'Upcycling de electrónicos en Abelha no Balcão: reutilizamos chatarra, basura electrónica y piezas desechadas, como portátiles, iPhones, motores y sensores.',
    },
  },
}

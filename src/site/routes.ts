import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Abelha no Balcão | Conserto de hardware e celulares',
      description:
        'Conserto e manutenção de hardware e celulares: notebooks, iPhones, impressoras antigas e componentes, com reaproveitamento de peças em bom estado.',
    },
    es: {
      title: 'Abelha no Balcão | Reparación de hardware y celulares',
      description:
        'Reparación y mantenimiento de hardware y celulares: portátiles, iPhones, impresoras antiguas y componentes, con reutilización de piezas en buen estado.',
    },
  },
}

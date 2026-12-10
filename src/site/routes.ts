import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Abelha no Balcão',
      description: 'Conversa por texto e voz, busca na web e lugares próximos com a Abelha no Balcão.',
    },
    es: {
      title: 'Abelha no Balcão',
      description: 'Conversación por texto y voz, búsqueda en la web y lugares cercanos con Abelha no Balcão.',
    },
  },
}

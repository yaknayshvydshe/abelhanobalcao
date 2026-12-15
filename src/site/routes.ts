import type { Locale } from '@/i18n/types'

type PageMeta = { title: string; description: string }

export const pageMeta: { home: Record<Locale, PageMeta> } = {
  home: {
    pt: {
      title: 'Abelha no Balcão | Assistente de IA com voz e busca na web',
      description:
        'Converse por texto ou voz com a Abelha no Balcão: IA que pesquisa na web, cita fontes, mostra lugares próximos e compara preços. Pergunte agora.',
    },
    es: {
      title: 'Abelha no Balcão | Asistente de IA con voz y búsqueda web',
      description:
        'Habla o escribe con Abelha no Balcão: una IA que busca en la web, cita fuentes, muestra lugares cercanos y compara precios. Empieza ahora.',
    },
  },
}

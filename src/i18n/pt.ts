import { legalUpdated } from '@/data/legalDate'
import type { Dict } from '@/i18n/types'
import { sitePt } from '@/i18n/site.pt'

export const pt: Dict = {
  locale: 'pt',
  htmlLang: 'pt-BR',
  skip: 'Pular para o conteúdo',
  nav: {
    home: 'Início',
  },
  lang: {
    pt: 'Português (Brasil)',
    es: 'Español',
  },
  footer: {
    license: 'Termos e licença',
    licenseUpdated: `última atualização: ${legalUpdated.pt}`,
    contact: 'Contato',
    tagline: 'Consertar é cuidar do planeta.',
  },
  site: sitePt,
}

import { legalUpdated } from '@/data/legalDate'
import type { Dict } from '@/i18n/types'
import { siteEs } from '@/i18n/site.es'

export const es: Dict = {
  locale: 'es',
  htmlLang: 'es',
  skip: 'Saltar al contenido',
  nav: {
    home: 'Inicio',
  },
  lang: {
    pt: 'Português (Brasil)',
    es: 'Español',
  },
  footer: {
    license: 'Términos y licencia',
    licenseUpdated: `última actualización: ${legalUpdated.es}`,
    contact: 'Contacto',
    tagline: 'Reparar es cuidar del planeta.',
  },
  site: siteEs,
}

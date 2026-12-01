import { es } from '@/i18n/es'
import { pt } from '@/i18n/pt'
import type { Dict, Locale } from '@/i18n/types'

const dicts: Record<Locale, Dict> = { pt, es }

const fromPath = (pathname: string): Locale => {
  const [, first] = pathname.split('/')
  return first === 'es' ? 'es' : 'pt'
}

export const locale: Locale = fromPath(window.location.pathname)
export const t: Dict = dicts[locale]

export const langHref = (target: Locale): string => `/${target}/`

import { en } from '@/i18n/en'
import { pt } from '@/i18n/pt'
import type { Dict, Locale } from '@/i18n/types'

const dicts: Record<Locale, Dict> = { pt, en }

const fromPath = (pathname: string): Locale => {
  const [, first] = pathname.split('/')
  return first === 'en' ? 'en' : 'pt'
}

export const locale: Locale = fromPath(window.location.pathname)
export const t: Dict = dicts[locale]

export const langHref = (target: Locale): string => `/${target}/`

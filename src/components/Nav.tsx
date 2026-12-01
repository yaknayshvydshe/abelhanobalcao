import { LangSwitch } from '@/components/LangSwitch'
import { t } from '@/i18n'
import { pageHref, type PageKey } from '@/site/routes'

const links: readonly { page: PageKey; label: string }[] = [
  { page: 'api', label: t.site.nav.api },
  { page: 'precos', label: t.site.nav.pricing },
  { page: 'docs', label: t.site.nav.docs },
  { page: 'app', label: t.site.nav.app },
]

export function Nav({ current }: { current: PageKey }) {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a className="nav__brand" href={pageHref(t.locale, 'home')} aria-label={t.nav.home}>
          <img className="nav__mark" src="/abelha.svg" alt="" />
        </a>

        <nav className="nav__links" aria-label={t.nav.home}>
          {links.map((link) => (
            <a
              key={link.page}
              href={pageHref(t.locale, link.page)}
              className={current === link.page ? 'is-active' : undefined}
              aria-current={current === link.page ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__bar">
          <a className="nav__enter" href={pageHref(t.locale, 'entrar')}>
            {t.site.nav.signIn}
          </a>
          <LangSwitch page={current} />
        </div>
      </div>
    </header>
  )
}

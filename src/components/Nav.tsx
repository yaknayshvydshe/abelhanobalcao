import { LangSwitch } from '@/components/LangSwitch'
import { t } from '@/i18n'

export function Nav() {
  const copy = t.site.home.header

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href={`/${t.locale}/`} aria-label={copy.logoLabel}>
          <img className="site-header__mark" src="/abelha.svg" alt="" width={32} height={30} />
        </a>

        <div className="site-header__actions">
          <LangSwitch />
        </div>
      </div>
    </header>
  )
}

import { LangSwitch } from '@/components/LangSwitch'
import { t } from '@/i18n'

export function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a className="nav__brand" href="#top" aria-label={t.nav.home}>
          <img className="nav__mark" src="/abelha.svg" alt="" />
        </a>

        <div className="nav__bar">
          <LangSwitch />
        </div>
      </div>
    </header>
  )
}

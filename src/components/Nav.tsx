import { LangSwitch } from '@/components/LangSwitch'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { client } from '@/data/client'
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
          <a
            className="site-header__wa"
            href={client.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.whatsappLabel}
          >
            <WhatsAppIcon size={20} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  )
}

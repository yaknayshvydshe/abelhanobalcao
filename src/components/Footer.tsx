import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { client } from '@/data/client'
import { t } from '@/i18n'
import '@/styles/footer.css'

type FooterProps = {
  onOpenLegal?: () => void
  chatSlotRef?: (node: HTMLDivElement | null) => void
  chatActive?: boolean
}

export function Footer({ onOpenLegal, chatSlotRef, chatActive = false }: FooterProps) {
  const copy = t.footer

  return (
    <footer className={`footer${chatActive ? ' footer--chat-active' : ''}`}>
      <div className={`home-wrap footer__shell${chatActive ? ' footer__shell--chat-active' : ''}`}>
        <div className="footer__chat" ref={chatSlotRef} />

        <div className="footer__brand">
          <a className="footer__bee" href={`/${t.locale}/`} aria-label={t.site.home.header.logoLabel}>
            <img src="/abelha.svg" alt="" width={72} height={67} />
          </a>
          <p className="footer__tagline">{copy.tagline}</p>
        </div>

        <nav className="footer__nav" aria-label={copy.contact}>
          <div className="footer__col">
            <p className="footer__col-title">{copy.contact}</p>
            <div className="footer__links">
              <a href={client.instagram.href} target="_blank" rel="noopener noreferrer">
                {client.instagram.display} <span aria-hidden="true">↗</span>
              </a>
              <a href={`mailto:${client.email}`}>{client.email}</a>
            </div>
          </div>
        </nav>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Abelha no Balcão</span>
          {onOpenLegal && (
            <p className="footer__legal">
              <button type="button" className="footer__legal-link" onClick={onOpenLegal}>
                {copy.license}{' '}
                <span className="footer__legal-sep" aria-hidden="true">
                  ·
                </span>{' '}
                <span className="footer__legal-updated">{copy.licenseUpdated}</span>
              </button>
            </p>
          )}
        </div>
      </div>

      <a
        className={`wa-fab${chatActive ? ' wa-fab--chat' : ''}`}
        href={client.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.site.home.header.whatsappLabel}
      >
        <WhatsAppIcon size={28} />
      </a>
    </footer>
  )
}

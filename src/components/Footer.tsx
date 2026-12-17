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
  const copy = t.site.home.footer

  return (
    <footer
      className={`footer site-footer${chatActive ? ' footer--chat-active site-footer--chat-active' : ''}`}
    >
      <div className="site-footer__inner">
        <div
          className={`site-footer__chat${chatActive ? ' site-footer__chat--active' : ''}`}
          ref={chatSlotRef}
        />

        <p className="site-footer__title">{copy.title}</p>
        <p className="site-footer__line">{copy.addressHours}</p>
        <p className="site-footer__line">
          <a href={client.whatsapp.href} target="_blank" rel="noopener noreferrer">
            {copy.whatsappText}
          </a>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${client.email}`}>{copy.emailText}</a>
        </p>
        <p className="site-footer__line">{copy.cnpj}</p>

        {onOpenLegal && (
          <p className="site-footer__legal">
            <button type="button" className="site-footer__legal-link" onClick={onOpenLegal}>
              {t.footer.license}
            </button>
          </p>
        )}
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

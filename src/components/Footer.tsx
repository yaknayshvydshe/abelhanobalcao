import { contactLinks } from '@/data/contact'
import { profile } from '@/data/profile'
import { repositoryUrl } from '@/data/repo'
import { t } from '@/i18n'
import '@/styles/footer.css'

type FooterProps = {
  onOpenLegal?: () => void
  chatSlotRef?: (node: HTMLDivElement | null) => void
  chatActive?: boolean
}

export function Footer({ onOpenLegal, chatSlotRef, chatActive = false }: FooterProps) {
  const copy = t.footer
  const upcycling = t.site.chat.upcycling
  const email = contactLinks.email.trim()
  const emailHref = email.startsWith('mailto:') ? email : `mailto:${email}`
  const sectionLinks = [
    { href: '#pecas', label: upcycling.piecesTitle },
    { href: '#servico', label: upcycling.serviceTitle },
    { href: '#conceito', label: upcycling.conceptTitle },
    { href: '#vantagens', label: upcycling.advantagesTitle },
    { href: '#perguntas', label: upcycling.faqTitle },
    { href: '#duvidas', label: upcycling.contactTitle },
  ]

  return (
    <footer className={`footer${chatActive ? ' footer--chat-active' : ''}`}>
      <div className={`wrap footer__shell${chatActive ? ' footer__shell--chat-active' : ''}`}>
        <div className="footer__chat" ref={chatSlotRef} />

        <div className="footer__brand">
          <a
            className="footer__bee"
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Abrir o projeto no GitHub"
            title="GitHub"
          >
            <img src="/abelha.svg" alt="" width={32} height={30} />
          </a>
          <p className="footer__brand-name">Abelha no Balcão</p>
          <p className="footer__tagline">{upcycling.heroTagline}</p>
        </div>

        <nav className="footer__nav" aria-label={copy.links}>
          <div className="footer__col">
            <p className="footer__col-title">{copy.nav}</p>
            <div className="footer__links">
              {sectionLinks.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer__col">
            <p className="footer__col-title">{copy.contact}</p>
            <div className="footer__links">
              <a href={profile.instagram} target="_blank" rel="noreferrer noopener">
                @abelhanobalcao ↗
              </a>
              <a href={emailHref}>{email}</a>
            </div>
          </div>
        </nav>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Abelha no Balcão</span>
          {onOpenLegal && (
            <p className="footer__legal">
              <button type="button" className="footer__legal-link" onClick={onOpenLegal}>
                {copy.license}
              </button>
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}

import { profile } from '@/data/profile'
import { repositoryUrl } from '@/data/repo'
import { t } from '@/i18n'
import '@/styles/footer.css'

type FooterProps = {
  onOpenLegal?: () => void
}

export function Footer({ onOpenLegal }: FooterProps) {
  const copy = t.footer

  return (
    <footer className="footer">
      <div className="wrap footer__shell">
        <div className="footer__brand">
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Abrir o projeto no GitHub"
            title="GitHub"
          >
            <img src="/abelha.svg" alt="" />
          </a>
        </div>

        <nav className="footer__nav" aria-label={copy.links}>
          <a href={profile.instagram} target="_blank" rel="noreferrer noopener">
            @abelhanobalcao ↗
          </a>
        </nav>

        {onOpenLegal && (
          <p className="footer__legal">
            <button type="button" className="footer__legal-link" onClick={onOpenLegal}>
              {copy.license}
            </button>
          </p>
        )}
      </div>
    </footer>
  )
}

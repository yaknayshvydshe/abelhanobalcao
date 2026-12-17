import { useEffect, useRef } from 'react'
import { legalEs } from '@/data/legal.es'
import { legalPt } from '@/data/legal.pt'
import { t } from '@/i18n'
import '@/styles/legal.css'

type LegalModalProps = {
  open: boolean
  onClose: () => void
}

export function LegalModal({ open, onClose }: LegalModalProps) {
  const copy = t.locale === 'es' ? legalEs : legalPt
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<Element | null>(null)

  useEffect(() => {
    if (!open) return
    previousFocus.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      window.clearTimeout(timer)
      if (previousFocus.current instanceof HTMLElement) previousFocus.current.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="legalmodal" role="dialog" aria-modal="true" aria-labelledby="legalmodal-title">
      <button type="button" className="legalmodal__backdrop" onClick={onClose} aria-label={copy.close} />

      <div className="legalmodal__panel">
        <header className="legalmodal__head">
          <div>
            <span className="legalmodal__eyebrow">Abelha no Balcão</span>
            <h2 id="legalmodal-title">{copy.title}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="legalmodal__close"
            onClick={onClose}
            aria-label={copy.close}
          >
            ×
          </button>
        </header>

        <div className="legalmodal__body">
          <div className="legalmodal__meta">
            <span>{copy.updated}</span>
          </div>

          <p className="legalmodal__intro">{copy.intro}</p>

          {copy.sections.map((section) => (
            <section className="legalmodal__section" key={section.title}>
              <h3>{section.title}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="legalmodal__section">
            <h3>{copy.licenseTitle}</h3>
            <p>{copy.licenseIntro}</p>
            <pre className="legalmodal__license">{copy.licenseText}</pre>
            <p className="legalmodal__license-links">
              <a href={copy.licenseUrl} target="_blank" rel="noreferrer noopener">
                {copy.licenseUrlLabel} ↗
              </a>
              <a href={copy.sourceUrl} target="_blank" rel="noreferrer noopener">
                {copy.sourceLabel} ↗
              </a>
            </p>
          </section>

          <section className="legalmodal__section">
            <h3>{copy.imageCreditsTitle}</h3>
            <p>{copy.imageCreditsText}</p>
            <p className="legalmodal__license-links">
              {copy.imageCreditsLinks.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noreferrer noopener">
                  {link.label} ↗
                </a>
              ))}
            </p>
          </section>

          <section className="legalmodal__section legalmodal__contact">
            <h3>{copy.contactTitle}</h3>
            <p>{copy.contactBody}</p>
            <a href={copy.contactUrl} target="_blank" rel="noreferrer noopener">
              {copy.contactLabel} ↗
            </a>
          </section>

          <button type="button" className="legalmodal__done" onClick={onClose}>
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  )
}

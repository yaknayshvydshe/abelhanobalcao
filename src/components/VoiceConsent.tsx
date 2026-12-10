import { useEffect, useRef } from 'react'
import { t } from '@/i18n'
import '@/styles/consent.css'

type VoiceConsentProps = {
  open: boolean
  onCancel: () => void
  onContinue: () => void
  onOpenLegal: () => void
}

export function VoiceConsent({ open, onCancel, onContinue, onOpenLegal }: VoiceConsentProps) {
  const copy = t.site.chat
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => panelRef.current?.focus(), 60)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      window.clearTimeout(timer)
    }
  }, [open, onCancel])

  if (!open) return null

  return (
    <div className="consent" role="dialog" aria-modal="true" aria-labelledby="voice-consent-title">
      <button
        type="button"
        className="consent__backdrop"
        onClick={onCancel}
        aria-label={copy.voiceConsentCancel}
      />

      <div className="consent__panel" ref={panelRef} tabIndex={-1}>
        <header className="consent__head">
          <div>
            <span className="consent__eyebrow">Abelha no Balcão</span>
            <h2 id="voice-consent-title">{copy.voiceConsentTitle}</h2>
          </div>
          <button
            type="button"
            className="consent__close"
            onClick={onCancel}
            aria-label={copy.voiceConsentCancel}
          >
            ×
          </button>
        </header>

        <p className="consent__body">{copy.voiceConsentBody}</p>
        <p className="consent__note">{copy.voiceConsentNote}</p>

        <button type="button" className="consent__legal" onClick={onOpenLegal}>
          {copy.voiceConsentLegal} ↗
        </button>

        <div className="consent__actions">
          <button type="button" className="btn" onClick={onCancel}>
            {copy.voiceConsentCancel}
          </button>
          <button type="button" className="btn btn--solid" onClick={onContinue}>
            {copy.voiceConsentContinue}
          </button>
        </div>
      </div>
    </div>
  )
}

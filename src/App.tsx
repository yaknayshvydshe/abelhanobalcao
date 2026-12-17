import { Component, createRef, lazy, Suspense, useState, type ReactNode } from 'react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { ChatHome } from '@/pages/ChatHome'
import { t } from '@/i18n'
import '@/styles/home.css'

const LegalModal = lazy(() =>
  import('@/components/LegalModal').then((module) => ({ default: module.LegalModal })),
)

type LegalBoundaryProps = {
  children: ReactNode
  locale: 'pt' | 'es'
  onClose: () => void
}

class LegalBoundary extends Component<LegalBoundaryProps, { failed: boolean }> {
  state = { failed: false }
  private closeRef = createRef<HTMLButtonElement>()
  private previousFocus: Element | null = null
  private previousOverflow = ''

  private onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') this.props.onClose()
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidMount() {
    this.previousFocus = document.activeElement
    this.previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', this.onKey)
    this.closeRef.current?.focus()
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.onKey)
    document.body.style.overflow = this.previousOverflow
    if (this.previousFocus instanceof HTMLElement) this.previousFocus.focus()
  }

  render() {
    if (!this.state.failed) return this.props.children
    const es = this.props.locale === 'es'
    const closeLabel = es ? 'Cerrar' : 'Fechar'
    return (
      <div className="legalmodal" role="alertdialog" aria-modal="true" aria-labelledby="legal-error-title">
        <button
          type="button"
          className="legalmodal__backdrop"
          onClick={this.props.onClose}
          aria-label={closeLabel}
        />
        <div className="legalmodal__panel">
          <header className="legalmodal__head">
            <h2 id="legal-error-title">{es ? 'No se pudieron abrir los términos' : 'Não foi possível abrir os termos'}</h2>
            <button
              ref={this.closeRef}
              type="button"
              className="legalmodal__close"
              onClick={this.props.onClose}
              aria-label={closeLabel}
            >
              ×
            </button>
          </header>
          <div className="legalmodal__body">
            <p>
              {es
                ? 'No se pudieron cargar los términos. Recarga la página e inténtalo de nuevo.'
                : 'Não foi possível carregar os termos. Recarregue a página e tente novamente.'}
            </p>
            <button type="button" className="legalmodal__done" onClick={this.props.onClose}>
              {closeLabel}
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default function App() {
  const [legalOpen, setLegalOpen] = useState(false)
  const [composerSlot, setComposerSlot] = useState<HTMLDivElement | null>(null)
  const [chatActive, setChatActive] = useState(false)
  const openLegal = () => setLegalOpen(true)

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>

      <Nav />

      <main id="conteudo">
        <ChatHome
          onOpenLegal={openLegal}
          composerSlot={composerSlot}
          onActiveChange={setChatActive}
        />
      </main>

      <Footer
        onOpenLegal={openLegal}
        chatSlotRef={setComposerSlot}
        chatActive={chatActive}
      />

      {legalOpen && (
        <LegalBoundary locale={t.locale} onClose={() => setLegalOpen(false)}>
          <Suspense fallback={null}>
            <LegalModal open onClose={() => setLegalOpen(false)} />
          </Suspense>
        </LegalBoundary>
      )}
    </>
  )
}

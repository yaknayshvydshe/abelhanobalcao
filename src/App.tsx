import { Component, lazy, Suspense, useState, type ReactNode } from 'react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { ChatHome } from '@/pages/ChatHome'
import { t } from '@/i18n'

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

  static getDerivedStateFromError() {
    return { failed: true }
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
                ? 'No se pudieron cargar los términos ahora. Inténtalo de nuevo o cierra este aviso.'
                : 'Não foi possível carregar os termos agora. Tente novamente ou feche este aviso.'}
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
  const openLegal = () => setLegalOpen(true)

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>

      <Nav />

      <main id="conteudo">
        <ChatHome onOpenLegal={openLegal} />
      </main>

      <Footer onOpenLegal={openLegal} />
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

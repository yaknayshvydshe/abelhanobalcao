import { lazy, Suspense, useState } from 'react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { ChatHome } from '@/pages/ChatHome'
import { t } from '@/i18n'

const LegalModal = lazy(() =>
  import('@/components/LegalModal').then((module) => ({ default: module.LegalModal })),
)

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
        <Suspense fallback={null}>
          <LegalModal open onClose={() => setLegalOpen(false)} />
        </Suspense>
      )}
    </>
  )
}

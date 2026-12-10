import { useState } from 'react'
import { Nav } from '@/components/Nav'
import { Splash } from '@/components/Splash'
import { Footer } from '@/components/Footer'
import { LegalModal } from '@/components/LegalModal'
import { ChatHome } from '@/pages/ChatHome'
import { t } from '@/i18n'

export default function App() {
  const [legalOpen, setLegalOpen] = useState(false)
  const openLegal = () => setLegalOpen(true)

  return (
    <>
      <Splash />
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>

      <Nav />

      <main id="conteudo">
        <ChatHome onOpenLegal={openLegal} />
      </main>

      <Footer onOpenLegal={openLegal} />
      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} />
    </>
  )
}

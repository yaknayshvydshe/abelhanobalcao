import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Work } from '@/components/Work'
import { CaseStudy } from '@/components/CaseStudy'
import { Footer } from '@/components/Footer'
import { t } from '@/i18n'

export default function App() {
  return (
    <>
      <a className="skip" href="#top">
        {t.skip}
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <CaseStudy />
      </main>
      <Footer />
    </>
  )
}

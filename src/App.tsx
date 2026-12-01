import { Nav } from '@/components/Nav'
import { Strip } from '@/components/Strip'
import { Hero } from '@/components/Hero'
import { CaseStudy } from '@/components/CaseStudy'
import { Footer } from '@/components/Footer'
import { ApiPage } from '@/pages/ApiPage'
import { PricingPage } from '@/pages/PricingPage'
import { DocsPage } from '@/pages/DocsPage'
import { AppPage } from '@/pages/AppPage'
import { SignInPage } from '@/pages/SignInPage'
import { t } from '@/i18n'
import type { PageKey } from '@/site/routes'

const pages: Record<Exclude<PageKey, 'home'>, () => React.JSX.Element> = {
  api: ApiPage,
  precos: PricingPage,
  docs: DocsPage,
  app: AppPage,
  entrar: SignInPage,
}

export default function App({ page }: { page: PageKey }) {
  const Page = page === 'home' ? null : pages[page]

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>

      <Nav current={page} />
      {page === 'home' && <Strip />}

      <main id="conteudo">
        {page === 'home' ? (
          <>
            <Hero />
            <CaseStudy />
          </>
        ) : (
          Page && <Page />
        )}
      </main>

      <Footer />
    </>
  )
}

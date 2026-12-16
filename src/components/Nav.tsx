import { useEffect, useRef, useState } from 'react'
import { LangSwitch } from '@/components/LangSwitch'
import { t } from '@/i18n'

export function Nav() {
  const [hidden, setHidden] = useState(false)
  const sentinelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    const update = () => setHidden(window.scrollY > 0)

    update()
    window.addEventListener('scroll', update, { passive: true })

    let observer: IntersectionObserver | null = null
    if (sentinel && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => setHidden(!entry?.isIntersecting),
        { threshold: 1 },
      )
      observer.observe(sentinel)
    }

    return () => {
      window.removeEventListener('scroll', update)
      observer?.disconnect()
    }
  }, [])

  return (
    <>
      <span ref={sentinelRef} className="nav__sentinel" aria-hidden="true" />
      <header className={`nav${hidden ? ' is-hidden' : ''}`}>
        <div className="nav__inner">
          <a className="nav__brand" href={`/${t.locale}/`} aria-label={t.nav.home}>
            <span className="nav__chip">
              <img className="nav__mark" src="/abelha.svg" alt="" />
            </span>
            <span className="nav__name">Abelha no Balcão</span>
          </a>

          <div className="nav__bar">
            <LangSwitch />
          </div>
        </div>
      </header>
    </>
  )
}

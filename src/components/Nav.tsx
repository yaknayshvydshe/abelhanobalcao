import { useEffect, useRef, useState } from 'react'
import { LangSwitch } from '@/components/LangSwitch'
import { t } from '@/i18n'

const HIDE_AFTER = 96
const SHOW_BEFORE = 16
const HYSTERESIS = 28

export function Nav() {
  const copy = t.site.home.header
  const [hidden, setHidden] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const hiddenRef = useRef(false)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    let lastY = Math.max(window.scrollY, 0)
    let accumulated = 0
    let frame = 0

    const apply = (next: boolean) => {
      if (hiddenRef.current === next) return
      hiddenRef.current = next
      setHidden(next)
    }

    const update = () => {
      frame = 0
      const y = Math.max(window.scrollY, 0)
      const diff = y - lastY
      lastY = y

      if (y <= SHOW_BEFORE) {
        accumulated = 0
        apply(false)
        return
      }

      if (diff === 0) return

      if (hiddenRef.current) {
        accumulated = diff < 0 ? accumulated - diff : 0
        if (accumulated >= HYSTERESIS) {
          accumulated = 0
          apply(false)
        }
      } else {
        accumulated = diff > 0 ? accumulated + diff : 0
        if (y > HIDE_AFTER && accumulated >= HYSTERESIS) {
          accumulated = 0
          apply(true)
        }
      }
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    const onFocusIn = () => {
      accumulated = 0
      apply(false)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    header.addEventListener('focusin', onFocusIn)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      header.removeEventListener('focusin', onFocusIn)
    }
  }, [])

  return (
    <header ref={headerRef} className={`site-header${hidden ? ' site-header--hidden' : ''}`}>
      <div className="site-header__inner">
        <a className="site-header__brand" href={`/${t.locale}/`} aria-label={copy.logoLabel}>
          <img className="site-header__mark" src="/abelha.svg" alt="" width={32} height={30} />
        </a>

        <div className="site-header__actions">
          <LangSwitch />
        </div>
      </div>
    </header>
  )
}

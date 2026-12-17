import { useLayoutEffect, type RefObject } from 'react'

const REVEAL_ATTR = 'data-reveal'
const READY_CLASS = 'reveal-ready'
const VISIBLE_CLASS = 'is-revealed'
const ROOT_MARGIN = '0px 0px -8% 0px'
const THRESHOLD = 0.12

/**
 * Revela os elementos [data-reveal] dentro de `rootRef` conforme entram na viewport.
 *
 * O estado inicial oculto só existe enquanto a classe `reveal-ready` estiver no
 * container (adicionada por JS). Sem JS, com `prefers-reduced-motion` ou sem
 * IntersectionObserver, todo o conteúdo permanece visível.
 */
export function useScrollReveal(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || typeof window === 'undefined') return
    if (!('IntersectionObserver' in window)) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>(`[${REVEAL_ATTR}]`))
    if (targets.length === 0) return

    let observer: IntersectionObserver
    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            // Também revela o que já passou acima da viewport (saltos/rolagem rápida)
            if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue
            entry.target.classList.add(VISIBLE_CLASS)
            observer.unobserve(entry.target)
          }
        },
        { rootMargin: ROOT_MARGIN, threshold: THRESHOLD },
      )
    } catch {
      return
    }

    for (const target of targets) observer.observe(target)
    root.classList.add(READY_CLASS)

    // Garante a entrada dos elementos já visíveis no primeiro carregamento,
    // mesmo que o observer atrase o primeiro callback.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight
        for (const target of targets) {
          if (target.getBoundingClientRect().top < viewportHeight * 0.94) {
            target.classList.add(VISIBLE_CLASS)
            observer.unobserve(target)
          }
        }
      })
    })

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target instanceof Element ? event.target.closest(`[${REVEAL_ATTR}]`) : null
      if (target) target.classList.add(VISIBLE_CLASS)
    }

    // Saltos grandes (barra de rolagem, End, âncoras) podem pular um elemento
    // sem que o observer dispare; neste caso ele já está acima da viewport.
    let scrollFrame = 0
    const onScroll = () => {
      if (scrollFrame) return
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0
        for (const target of targets) {
          if (target.classList.contains(VISIBLE_CLASS)) continue
          if (target.getBoundingClientRect().bottom <= 0) {
            target.classList.add(VISIBLE_CLASS)
            observer.unobserve(target)
          }
        }
      })
    }

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        cancelAnimationFrame(frame)
        cancelAnimationFrame(scrollFrame)
        observer.disconnect()
        root.classList.remove(READY_CLASS)
      }
    }

    root.addEventListener('focusin', onFocusIn)
    window.addEventListener('scroll', onScroll, { passive: true })
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(scrollFrame)
      observer.disconnect()
      root.removeEventListener('focusin', onFocusIn)
      window.removeEventListener('scroll', onScroll)
      motionQuery.removeEventListener('change', onMotionChange)
      root.classList.remove(READY_CLASS)
    }
  }, [rootRef])
}

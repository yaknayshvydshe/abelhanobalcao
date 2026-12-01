import { useEffect, useState } from 'react'

const MIN_VISIBLE_MS = 600
const MAX_WAIT_MS = 5000

export function Splash() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    let alive = true
    const started = Date.now()

    const finish = () => {
      if (!alive) return
      const elapsed = Date.now() - started
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed)
      window.setTimeout(() => {
        if (alive) setDone(true)
      }, wait)
    }

    const timer = window.setTimeout(finish, MAX_WAIT_MS)
    fetch('/api/ai/model')
      .then(finish)
      .catch(finish)

    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [])

  if (done) return null

  return (
    <div className="splash" role="status" aria-live="polite">
      <img className="splash__mark" src="/abelha.svg" alt="" />
      <span className="splash__bar" aria-hidden="true" />
      <span className="sr-only">Carregando Beeletronic</span>
    </div>
  )
}

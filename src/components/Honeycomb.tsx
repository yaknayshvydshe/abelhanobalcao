import { useEffect, useRef, useState } from 'react'

const HEX_RADIUS = 1
const COLUMNS = 9
const ROWS = 7
const VIEWBOX = '-9 -7 18 14'

function buildHoneycombPath(): string {
  const parts: string[] = []
  const stepX = HEX_RADIUS * Math.sqrt(3)
  const stepY = HEX_RADIUS * 1.5

  for (let col = 0; col < COLUMNS; col++) {
    for (let row = 0; row < ROWS; row++) {
      const cx = (col - (COLUMNS - 1) / 2) * stepX
      const cy = (row - (ROWS - 1) / 2) * stepY + (col % 2 === 0 ? 0 : stepY / 2)

      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i
        const x = (cx + HEX_RADIUS * Math.cos(angle)).toFixed(2)
        const y = (cy + HEX_RADIUS * Math.sin(angle)).toFixed(2)
        parts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`)
      }
      parts.push('Z')
    }
  }

  return parts.join('')
}

// Padrão estático em SVG: substitui o canvas WebGL (three) e não baixa JS extra.
const HONEYCOMB_PATH = buildHoneycombPath()

export function Honeycomb({ className = 'hero__honeycomb' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.01 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={ref}
      className={`honeycomb${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      viewBox={VIEWBOX}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="honeycomb__grid">
        <path className="honeycomb__lines" d={HONEYCOMB_PATH} />
      </g>
    </svg>
  )
}

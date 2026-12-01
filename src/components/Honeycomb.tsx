import { useEffect, useRef } from 'react'
import {
  BufferGeometry,
  Clock,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'

const HEX_RADIUS = 1
const COLUMNS = 9
const ROWS = 7

function buildHexes(): Float32BufferAttribute {
  const points: number[] = []
  const stepX = HEX_RADIUS * Math.sqrt(3)
  const stepY = HEX_RADIUS * 1.5

  for (let col = 0; col < COLUMNS; col++) {
    for (let row = 0; row < ROWS; row++) {
      const cx = (col - (COLUMNS - 1) / 2) * stepX
      const cy = (row - (ROWS - 1) / 2) * stepY + (col % 2 === 0 ? 0 : stepY / 2)
      const cz = -(cx * cx) * 0.045

      for (let i = 0; i < 6; i++) {
        const a0 = (Math.PI / 3) * i
        const a1 = (Math.PI / 3) * (i + 1)
        points.push(cx + HEX_RADIUS * Math.cos(a0), cy + HEX_RADIUS * Math.sin(a0), cz)
        points.push(cx + HEX_RADIUS * Math.cos(a1), cy + HEX_RADIUS * Math.sin(a1), cz)
      }
    }
  }

  return new Float32BufferAttribute(points, 3)
}

export function Honeycomb({ className = 'hero__honeycomb' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearAlpha(0)

    const scene = new Scene()
    const camera = new PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(0, 0, 17)

    const geometry = new BufferGeometry()
    geometry.setAttribute('position', buildHexes())

    const material = new LineBasicMaterial({
      color: 0xfedd24,
      transparent: true,
      opacity: 0.42,
    })

    const mesh = new LineSegments(geometry, material)
    const group = new Group()
    group.add(mesh)
    group.rotation.set(-0.35, 0.4, 0)
    scene.add(group)

    const resize = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (width === 0 || height === 0) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const clock = new Clock()
    let frame = 0

    const render = () => {
      const t = clock.getElapsedTime()
      group.rotation.y = 0.4 + t * 0.055 + pointer.x * 0.12
      group.rotation.x = -0.35 - pointer.y * 0.09
      group.position.y = Math.sin(t * 0.5) * 0.18
      renderer.render(scene, camera)
    }

    if (reduced) {
      render()
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      const loop = () => {
        render()
        frame = requestAnimationFrame(loop)
      }
      loop()
    }

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame)
      } else if (!reduced) {
        clock.start()
        frame = requestAnimationFrame(function loop() {
          render()
          frame = requestAnimationFrame(loop)
        })
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointerMove)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas className={className} ref={canvasRef} aria-hidden="true" />
}

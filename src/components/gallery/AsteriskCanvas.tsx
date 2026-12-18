import { useCallback, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import {
  computeCanvasSize,
  getAvailableWidth,
  getAsteriskSampleStep,
} from '../../utils/canvasLayout'

type Particle = {
  tx: number
  ty: number
  x: number
  y: number
  r: number
  g: number
  b: number
  a: number
}

type Props = {
  src: string
  showStars: boolean
  zoom: number
}

const CHAR = '*'

export function AsteriskCanvas({ src, showStars, zoom }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const sampleRef = useRef(5)
  const animRef = useRef(0)
  const [ready, setReady] = useState(false)
  const reduced = usePrefersReducedMotion()

  const build = useCallback(async () => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = src
    await img.decode().catch(() => undefined)

    const availW = getAvailableWidth(container)
    const sample = getAsteriskSampleStep()
    sampleRef.current = sample

    const { w, h } = computeCanvasSize(img.width, img.height, availW, {
      maxWidth: 520,
      maxHeightRatio: 0.5,
      zoom,
    })

    const dpr = Math.min(window.devicePixelRatio, 2)

    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    canvas.style.maxWidth = '100%'

    const off = document.createElement('canvas')
    off.width = w
    off.height = h
    const octx = off.getContext('2d')
    if (!octx || !img.width) return

    octx.drawImage(img, 0, 0, w, h)
    const { data } = octx.getImageData(0, 0, w, h)
    const particles: Particle[] = []

    for (let y = 0; y < h; y += sample) {
      for (let x = 0; x < w; x += sample) {
        const i = (y * w + x) * 4
        const a = data[i + 3]
        if (a < 40) continue
        particles.push({
          tx: x,
          ty: y,
          x: reduced ? x : Math.random() * w,
          y: reduced ? y : Math.random() * h,
          r: data[i],
          g: data[i + 1],
          b: data[i + 2],
          a: a / 255,
        })
      }
    }

    particlesRef.current = particles
    setReady(true)
  }, [src, zoom, reduced])

  useEffect(() => {
    const container = containerRef.current
    void build()

    const onResize = () => void build()
    window.addEventListener('resize', onResize)
    window.visualViewport?.addEventListener('resize', onResize)

    const ro = container ? new ResizeObserver(onResize) : null
    if (container) ro?.observe(container)

    return () => {
      window.removeEventListener('resize', onResize)
      window.visualViewport?.removeEventListener('resize', onResize)
      ro?.disconnect()
    }
  }, [build])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !ready) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio, 2)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const particles = particlesRef.current
    const w = canvas.width / dpr
    const h = canvas.height / dpr
    const sample = sampleRef.current

    const drawOriginal = () => {
      const img = new Image()
      img.src = src
      img.onload = () => {
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
      }
    }

    const drawStars = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `${sample + 2}px ui-monospace, monospace`

      const ease = reduced ? 1 : Math.min(1, t / 1.8)

      for (const p of particles) {
        if (!reduced) {
          p.x += (p.tx - p.x) * 0.08 * ease
          p.y += (p.ty - p.y) * 0.08 * ease
        }
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.a})`
        ctx.fillText(CHAR, p.x, p.y)
      }
    }

    let start = performance.now()

    const loop = (now: number) => {
      const t = (now - start) / 1000
      if (showStars) drawStars(t)
      else drawOriginal()
      if (showStars && !reduced) animRef.current = requestAnimationFrame(loop)
    }

    cancelAnimationFrame(animRef.current)
    if (showStars) {
      start = performance.now()
      if (reduced) drawStars(1)
      else animRef.current = requestAnimationFrame(loop)
    } else {
      drawOriginal()
    }

    return () => cancelAnimationFrame(animRef.current)
  }, [showStars, ready, src, reduced])

  return (
    <div className="asterisk-canvas-wrap" ref={containerRef}>
      <canvas ref={canvasRef} className="asterisk-canvas" />
    </div>
  )
}
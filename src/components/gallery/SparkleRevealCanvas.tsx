import { motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Particle = {
  tx: number
  ty: number
  ox: number
  oy: number
  x: number
  y: number
  phase: number
  r: number
  g: number
  b: number
  a: number
  size: number
  char: string
}

type Phase = 'waiting' | 'assembling' | 'revealed'

type Props = {
  src: string
  overlayLines: string[]
  hint?: string
}

const SAMPLE = 4
const SPARKLES = ['✦', '✧', '·', '♥'] as const

export function SparkleRevealCanvas({
  src,
  overlayLines,
  hint = 'Tap to bloom your rose',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animRef = useRef(0)
  const assembleStartRef = useRef(0)
  const [ready, setReady] = useState(false)
  const [phase, setPhase] = useState<Phase>('waiting')
  const reduced = usePrefersReducedMotion()

  const build = useCallback(async () => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = src
    await img.decode().catch(() => undefined)

    const maxW = Math.min(container.clientWidth, 420)
    const maxH = min(520, window.innerHeight * 0.55)
    const scale = Math.min(maxW / (img.width || 1), maxH / (img.height || 1))
    const w = Math.floor((img.width || maxW) * scale)
    const h = Math.floor((img.height || maxW) * scale)
    const dpr = Math.min(window.devicePixelRatio, 2)

    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`

    const off = document.createElement('canvas')
    off.width = w
    off.height = h
    const octx = off.getContext('2d')
    if (!octx || !img.width) return

    octx.drawImage(img, 0, 0, w, h)
    const { data } = octx.getImageData(0, 0, w, h)
    const particles: Particle[] = []

    for (let y = 0; y < h; y += SAMPLE) {
      for (let x = 0; x < w; x += SAMPLE) {
        const i = (y * w + x) * 4
        const a = data[i + 3]
        if (a < 50) continue
        const bright = (data[i] + data[i + 1] + data[i + 2]) / 3
        const ox = Math.random() * w
        const oy = Math.random() * h
        particles.push({
          tx: x,
          ty: y,
          ox,
          oy,
          x: reduced ? x : ox,
          y: reduced ? y : oy,
          phase: Math.random() * Math.PI * 2,
          r: data[i],
          g: data[i + 1],
          b: data[i + 2],
          a: a / 255,
          size: bright > 140 ? SAMPLE + 3 : SAMPLE + 1,
          char: SPARKLES[(x + y) % SPARKLES.length],
        })
      }
    }

    particlesRef.current = particles
    setReady(true)
  }, [src, reduced])

  useEffect(() => {
    void build()
    const onResize = () => {
      setPhase('waiting')
      void build()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [build])

  const drawSparkles = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, progress: number) => {
      ctx.clearRect(0, 0, w, h)
      const ease = reduced ? 1 : Math.min(1, progress)

      for (const p of particlesRef.current) {
        if (phase === 'waiting') {
          p.x = p.ox + Math.sin(progress * 1.8 + p.phase) * 10
          p.y = p.oy + Math.cos(progress * 1.5 + p.phase) * 10
        } else if (phase === 'assembling') {
          const speed = 0.04 + ease * 0.14
          p.x += (p.tx - p.x) * speed
          p.y += (p.ty - p.y) * speed
        }

        if (phase === 'revealed') continue

        ctx.save()
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.font = `${p.size}px "Cormorant Garamond", serif`
        const glow =
          phase === 'waiting' ? 0.35 + p.a * 0.5 : Math.min(1, ease * 1.2) * p.a
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${glow})`
        ctx.shadowColor = `rgba(242, 167, 198, ${glow * 0.8})`
        ctx.shadowBlur = phase === 'waiting' ? 6 : 3
        ctx.fillText(p.char, p.x, p.y)
        ctx.restore()
      }
    },
    [phase, reduced],
  )

  const drawImage = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, img: HTMLImageElement) => {
      ctx.clearRect(0, 0, w, h)
      ctx.drawImage(img, 0, 0, w, h)

      const grd = ctx.createLinearGradient(0, h * 0.55, 0, h)
      grd.addColorStop(0, 'rgba(16, 13, 29, 0)')
      grd.addColorStop(1, 'rgba(16, 13, 29, 0.75)')
      ctx.fillStyle = grd
      ctx.fillRect(0, 0, w, h)

      ctx.textAlign = 'center'
      const lineHeight = Math.max(28, w * 0.11)
      const startY = h * 0.78 - ((overlayLines.length - 1) * lineHeight) / 2
      overlayLines.forEach((line, i) => {
        ctx.font = `600 ${Math.max(26, w * 0.092)}px "Dancing Script", cursive`
        ctx.fillStyle = 'rgba(255, 244, 248, 0.97)'
        ctx.shadowColor = 'rgba(217, 75, 117, 0.55)'
        ctx.shadowBlur = 14
        ctx.fillText(line, w / 2, startY + i * lineHeight)
      })
    },
    [overlayLines],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !ready) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio, 2)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const w = canvas.width / dpr
    const h = canvas.height / dpr
    const img = new Image()
    img.src = src

    const tick = (now: number) => {
      if (phase === 'revealed' && img.complete) {
        drawImage(ctx, w, h, img)
        return
      }

      if (phase === 'assembling') {
        if (!assembleStartRef.current) assembleStartRef.current = now
        const t = (now - assembleStartRef.current) / 1000
        drawSparkles(ctx, w, h, Math.min(1, t / 2))
        if (t > 2.4) {
          setPhase('revealed')
          return
        }
      } else {
        drawSparkles(ctx, w, h, now / 1000)
      }

      animRef.current = requestAnimationFrame(tick)
    }

    cancelAnimationFrame(animRef.current)
    if (phase === 'revealed') {
      img.onload = () => drawImage(ctx, w, h, img)
      if (img.complete) drawImage(ctx, w, h, img)
    } else if (!reduced) {
      animRef.current = requestAnimationFrame(tick)
    } else {
      drawSparkles(ctx, w, h, 1)
    }

    return () => cancelAnimationFrame(animRef.current)
  }, [phase, ready, src, drawSparkles, drawImage, reduced])

  const onTap = () => {
    if (phase !== 'waiting') return
    assembleStartRef.current = 0
    setPhase(reduced ? 'revealed' : 'assembling')
  }

  return (
    <div className="sparkle-reveal" ref={containerRef}>
      <button
        type="button"
        className={`sparkle-reveal__stage ${phase !== 'waiting' ? 'is-active' : ''}`}
        onClick={onTap}
        disabled={phase !== 'waiting'}
        aria-label={hint}
      >
        <div className="sparkle-reveal__glow" aria-hidden />
        <canvas ref={canvasRef} className="sparkle-reveal__canvas" />
        {phase === 'waiting' && (
          <motion.span
            className="sparkle-reveal__hint script"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            {hint}
          </motion.span>
        )}
      </button>
    </div>
  )
}

function min(a: number, b: number) {
  return a < b ? a : b
}
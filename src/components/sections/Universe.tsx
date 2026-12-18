import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import {
  CLICKABLE_STAR_MESSAGES,
  CONSTELLATION_LINES,
  CONSTELLATION_POINTS,
  UNIVERSE_QUOTE,
} from '../../data/content'
import { SectionReveal } from '../common/SectionReveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Universe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [lineProgress, setLineProgress] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      setLineProgress(1)
      return
    }
    let start: number | null = null
    let id = 0
    const duration = 2800
    const tick = (t: number) => {
      if (start === null) start = t
      setLineProgress(Math.min(1, (t - start) / duration))
      if (t - start < duration) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [reduced])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement
    if (!parent) return

    const draw = () => {
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`

      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, rect.width, rect.height)

      const w = rect.width
      const h = rect.height
      const pts = CONSTELLATION_POINTS.map((p) => ({
        x: p.x * w,
        y: p.y * h,
      }))

      const totalSegments = CONSTELLATION_LINES.length
      const visibleSegments = lineProgress * totalSegments

      ctx.strokeStyle = 'rgba(242, 167, 198, 0.55)'
      ctx.lineWidth = 1.2
      CONSTELLATION_LINES.forEach(([a, b], i) => {
        if (i > visibleSegments) return
        const frac =
          i < Math.floor(visibleSegments)
            ? 1
            : visibleSegments - Math.floor(visibleSegments)
        const p1 = pts[a]
        const p2 = pts[b]
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(
          p1.x + (p2.x - p1.x) * frac,
          p1.y + (p2.y - p1.y) * frac,
        )
        ctx.stroke()
      })

      for (const p of pts) {
        ctx.beginPath()
        ctx.fillStyle = 'rgba(255, 244, 248, 0.9)'
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(parent)
    return () => ro.disconnect()
  }, [lineProgress])

  const interactiveStars = CLICKABLE_STAR_MESSAGES.map((msg, i) => ({
    msg,
    x: 15 + i * 22,
    y: 20 + (i % 2) * 18,
  }))

  return (
    <SectionReveal id="universe" className="universe">
      <div className="section-header">
        <span className="section-tag">02 — Written in stars</span>
        <h2 className="section-title">
          Out here, even the sky knows your name
        </h2>
      </div>

      <blockquote className="universe-quote">
        <p>{UNIVERSE_QUOTE.line1}</p>
        <p className="script universe-quote__line2">{UNIVERSE_QUOTE.line2}</p>
      </blockquote>

      <motion.p
        className="constellation-name script"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Monie
      </motion.p>

      <div className="constellation-stage">
        <canvas ref={canvasRef} className="constellation-canvas" />
        {interactiveStars.map((star) => (
          <button
            key={star.msg}
            type="button"
            className="constellation-star-btn"
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
            onClick={() => setMessage(star.msg)}
            aria-label="Reveal a secret"
          >
            <span className="constellation-star-btn__glow" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {message && (
          <motion.div
            className="star-toast"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            onClick={() => setMessage(null)}
          >
            <p className="script">{message}</p>
            <span className="star-toast__hint">tap to close</span>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="section-footnote">
        Tap the brighter stars — I left a few whispers for you.
      </p>
    </SectionReveal>
  )
}
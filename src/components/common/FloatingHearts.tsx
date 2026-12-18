import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const HEARTS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: `${8 + i * 11}%`,
  delay: i * 0.9,
  duration: 14 + (i % 4) * 2,
  size: 10 + (i % 3) * 4,
}))

export function FloatingHearts() {
  const reduced = usePrefersReducedMotion()
  if (reduced) return null

  return (
    <div className="floating-hearts" aria-hidden>
      {HEARTS.map((h) => (
        <motion.span
          key={h.id}
          className="floating-heart"
          style={{ left: h.left, fontSize: h.size }}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.35, 0.35, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  )
}
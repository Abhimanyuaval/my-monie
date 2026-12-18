import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { SCRAPBOOK_CARDS } from '../../data/content'
import { SectionReveal } from '../common/SectionReveal'

export function Scrapbook() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <SectionReveal id="scrapbook" className="scrapbook">
      <div className="section-header">
        <span className="section-tag">06 — Little notes</span>
        <h2 className="section-title script">
          Things I probably don&apos;t tell you enough…
        </h2>
      </div>

      <motion.div className="scrapbook__decoration" aria-hidden>
        <img src="/moments/4.jpeg" alt="" loading="lazy" />
      </motion.div>

      <div className="scrapbook-grid">
        {SCRAPBOOK_CARDS.map((card, i) => (
          <motion.button
            key={card.id}
            type="button"
            className={`scrapbook-card ${active === i ? 'is-open' : ''}`}
            style={{ rotate: `${(i % 3) * 2 - 2}deg` }}
            onClick={() => setActive(active === i ? null : i)}
            whileHover={{ y: -4 }}
          >
            <span className="scrapbook-card__id">{card.id}</span>
            <span className="scrapbook-card__front">open me</span>
            <span className="scrapbook-card__back script">{card.text}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="heart-burst"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            ♥
          </motion.div>
        )}
      </AnimatePresence>
    </SectionReveal>
  )
}
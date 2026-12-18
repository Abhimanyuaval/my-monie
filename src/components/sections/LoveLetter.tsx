import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LETTER_PARAGRAPHS } from '../../data/content'
import { SectionReveal } from '../common/SectionReveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const CHAR_MS = 42

export function LoveLetter() {
  const [open, setOpen] = useState(false)
  const [charIndex, setCharIndex] = useState(0)
  const fullText = LETTER_PARAGRAPHS.join('\n\n')
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!open || reduced) {
      if (open && reduced) setCharIndex(fullText.length)
      return
    }
    if (charIndex >= fullText.length) return
    const id = window.setTimeout(() => setCharIndex((c) => c + 1), CHAR_MS)
    return () => clearTimeout(id)
  }, [open, charIndex, fullText, reduced])

  const displayed = reduced ? fullText : fullText.slice(0, charIndex)

  return (
    <SectionReveal id="letter" className="love-letter">
      <div className="section-header">
        <span className="section-tag">05 — A letter from my heart</span>
        <h2 className="section-title">Dear Monie, ❤️</h2>
      </div>

      {!open ? (
        <motion.button
          type="button"
          className="envelope"
          onClick={() => setOpen(true)}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          aria-label="Open the letter"
        >
          <span className="envelope__flap" />
          <span className="envelope__body" />
          <span className="envelope__seal">♥</span>
          <span className="envelope__hint">Tap to open</span>
        </motion.button>
      ) : (
        <motion.article
          className="letter-paper"
          initial={{ opacity: 0, rotateX: -8, y: 20 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h3 className="letter-paper__head script">Dear Monie, ❤️</h3>
          <div className="letter-paper__body">
            {displayed.split('\n\n').map((para) => (
              <p
                key={para.slice(0, 24)}
                className={
                  para.startsWith('I LOVE YOU') ||
                  para.startsWith('Forever your')
                    ? 'letter-paper__emphasis script'
                    : undefined
                }
              >
                {para}
              </p>
            ))}
            {!reduced && charIndex < fullText.length && (
              <span className="type-caret" aria-hidden />
            )}
          </div>
        </motion.article>
      )}
    </SectionReveal>
  )
}
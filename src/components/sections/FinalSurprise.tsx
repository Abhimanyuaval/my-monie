import { motion } from 'framer-motion'
import { SectionReveal } from '../common/SectionReveal'

export function FinalSurprise() {
  return (
    <SectionReveal id="finale" className="finale">
      <motion.div
        className="finale__glow"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
      />

      <motion.div
        className="finale__message"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.4 }}
      >
        <p className="finale__before script">Before you leave, Monie…</p>
        <p className="finale__body">
          Whenever you doubt how special you are, remember that somewhere
          there&apos;s a person who smiles just by thinking about you.
        </p>
        <p className="finale__sign script">Forever your Abby. 🌹</p>
      </motion.div>
    </SectionReveal>
  )
}
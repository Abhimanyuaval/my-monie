import { motion } from 'framer-motion'
import { ScrollHint } from '../common/ScrollHint'

type Props = {
  entered: boolean
  onEnter: () => void
}

export function Hero({ entered, onEnter }: Props) {
  return (
    <section className="hero section" id="hero">
      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero__eyebrow">A little universe, made only for you</p>
        <h1 className="hero__title">
          <span className="script">Monie</span>
        </h1>
        <p className="hero__subtitle">
          Somewhere in this sky, I saved a place that belongs only to you.
        </p>

        {!entered ? (
          <motion.button
            type="button"
            className="btn-primary"
            onClick={onEnter}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Step inside ♥
          </motion.button>
        ) : (
          <motion.p
            className="hero__welcome script"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Welcome home, love.
          </motion.p>
        )}
      </motion.div>

      {entered && <ScrollHint />}
    </section>
  )
}
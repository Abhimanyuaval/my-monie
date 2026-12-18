import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

export function ScrollHint() {
  return (
    <motion.button
      type="button"
      className="scroll-hint"
      onClick={() => {
        document.getElementById('universe')?.scrollIntoView({ behavior: 'smooth' })
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 6, 0] }}
      transition={{
        opacity: { delay: 1.2, duration: 0.8 },
        y: { repeat: Infinity, duration: 2.2 },
      }}
      aria-label="Scroll to next section"
    >
      <ChevronDown size={22} />
    </motion.button>
  )
}
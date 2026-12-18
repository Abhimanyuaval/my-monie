import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  id?: string
}

export function SectionReveal({ children, className = '', id }: Props) {
  const { ref, inView } = useInView(0.12)
  const reduced = usePrefersReducedMotion()

  return (
    <motion.section
      ref={ref as React.RefObject<HTMLElement>}
      id={id}
      className={`section ${className}`}
      initial={reduced ? false : { opacity: 0, y: 48 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  )
}
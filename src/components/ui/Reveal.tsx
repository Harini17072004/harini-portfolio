import { motion, useReducedMotion } from 'framer-motion'
import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{ delay?: number; className?: string; y?: number }>

export function Reveal({ children, delay = 0, className, y = 18 }: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}

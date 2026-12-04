'use client'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  // SSR never hides content; motion is a progressive enhancement, not a visibility gate.
  return <motion.div className={className}
    initial={reduce ? false : { opacity: 1, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: reduce ? 0 : 0.65, ease: [0.16, 1, 0.3, 1], delay }}
  >{children}</motion.div>
}

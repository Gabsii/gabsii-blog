'use client'

import * as m from 'motion/react-client'

import { cn } from '~/util/cn'

// MotionConfig reducedMotion="user" (layout) shows it fully drawn for reduced motion.
export default function DrawLine({ className, vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <m.span
      aria-hidden="true"
      className={cn('absolute bg-secondary', vertical ? 'origin-top' : 'origin-left', className)}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
    />
  )
}

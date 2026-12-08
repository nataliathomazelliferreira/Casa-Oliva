import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { editorialEase, motionDuration } from '../../lib/motion'

const reveals = {
  text: { opacity: .94, y: 12 },
  fade: { opacity: .94 },
  image: { opacity: .9, scale: .985 },
}

export function Reveal({ children, className, delay = 0, effect = 'text' }: {
  children: ReactNode
  className?: string
  delay?: number
  effect?: keyof typeof reveals
}) {
  const reduced = useReducedMotion()
  const start = reveals[effect]
  const end = effect === 'image' ? { opacity: 1, scale: 1 } : effect === 'text' ? { opacity: 1, y: 0 } : { opacity: 1 }

  return (
    <motion.div
      className={className}
      initial={reduced ? false : start}
      whileInView={reduced ? undefined : end}
      viewport={{ once: true, amount: .06 }}
      transition={{ duration: effect === 'image' ? motionDuration.image : motionDuration.reveal, delay, ease: editorialEase }}
    >
      {children}
    </motion.div>
  )
}

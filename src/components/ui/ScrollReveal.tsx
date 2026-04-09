'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { fadeUp, fadeIn, slideRight, slideLeft, scaleUp } from '@/lib/animation'

const variants = { fadeUp, fadeIn, slideRight, slideLeft, scaleUp }

interface ScrollRevealProps {
  children: React.ReactNode
  variant?: keyof typeof variants
  delay?: number
  className?: string
}

export function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  className,
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduce = useReducedMotion()

  const selected = variants[variant]
  const reducedVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={shouldReduce ? reducedVariant : selected}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

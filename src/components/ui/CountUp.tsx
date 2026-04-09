'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface CountUpProps {
  value: string | number
  suffix?: string
  duration?: number
  className?: string
}

export function CountUp({ value, suffix = '', duration = 800, className }: CountUpProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState('0')

  const numericValue = typeof value === 'number' ? value : parseFloat(value)
  const isNumeric = !isNaN(numericValue)

  useEffect(() => {
    if (!isInView) return
    if (!isNumeric) {
      setDisplay(String(value))
      return
    }

    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      const current = Math.round(eased * numericValue)
      setDisplay(String(current))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, value, numericValue, isNumeric, duration])

  return (
    <span ref={ref} className={className}>
      {isNumeric ? display : display}
      {isNumeric && suffix}
    </span>
  )
}

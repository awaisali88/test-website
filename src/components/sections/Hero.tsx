'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EASING } from '@/lib/animation'
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Hero() {
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 500], [0, 150])
  const [showIndicator, setShowIndicator] = useState(true)

  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setShowIndicator(v < 100))
    return unsub
  }, [scrollY])

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, ease: EASING.smooth }}
      >
        <div className="absolute inset-0 bg-[#0F1623]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(15,22,35,0.88) 0%, rgba(15,22,35,0.45) 55%, rgba(15,22,35,0.15) 100%)',
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative max-w-content mx-auto px-6 lg:px-20 pb-24 lg:pb-32 pt-[50vh]">
        <div className="max-w-[720px]">
          <motion.p
            className="font-body text-[11px] font-medium uppercase tracking-[0.14em] text-[#C8D8E8] mb-4"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4, ease: EASING.out }}
          >
            Defense &middot; Intelligence &middot; Unmanned Systems
          </motion.p>

          <motion.h1
            className="font-display font-[800] text-[clamp(40px,8vw,72px)] leading-[1.05] tracking-[-0.03em] text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: EASING.out }}
          >
            Command
            <br />
            the Uncharted.
          </motion.h1>

          <motion.p
            className="font-body text-[18px] text-white/[0.72] max-w-[560px] mt-6 leading-[1.75]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5, ease: EASING.out }}
          >
            Uraan AI is a vertically integrated defense and intelligence technology company. We
            design, build, and deploy C4ISR systems, unmanned platforms, and hardware — every layer
            of the stack, entirely in-house.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-8"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.4, ease: EASING.out }}
          >
            <Button href="/contact" dark>
              Get in Touch
            </Button>
            <Button href="/products" variant="ghost" className="text-white border-white/40">
              Explore Our Products &rarr;
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {showIndicator && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.3 }}
        >
          <div className="w-[1px] h-12 bg-[#C8D8E8]/40" />
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown size={16} className="text-[#C8D8E8]/40 mt-1" />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EASING } from '@/lib/animation'

export function HardwareHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0F1623]">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(15,22,35,0.92) 0%, rgba(15,22,35,0.65) 100%)',
          }}
        />
      </div>
      <div className="relative max-w-content mx-auto px-6 lg:px-20 py-32">
        <div className="max-w-[800px]">
          <motion.p
            className="font-body text-[11px] font-medium uppercase tracking-[0.14em] text-[#C8D8E8] mb-4"
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.4, ease: EASING.out }}
          >
            Uraan AI Hardware Division
          </motion.p>
          <motion.h1
            className="font-display font-[800] text-[clamp(40px,8vw,72px)] leading-[1.05] tracking-[-0.03em] text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: EASING.out }}
          >
            We build the
            <br />
            hardware too.
          </motion.h1>
          <motion.p
            className="font-body text-[18px] text-white/[0.72] max-w-[600px] mt-6 leading-[1.75]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5, ease: EASING.out }}
          >
            Uraan AI does not stop at software. We design and manufacture ruggedized hardware — from
            command terminals and tactical handhelds to UAV airframes and encrypted communication
            systems. Everything built to run in the most demanding environments on earth.
          </motion.p>
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.75, duration: 0.4, ease: EASING.out }}
          >
            <Button href="/contact/engage" dark>
              Discuss Hardware Requirements
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

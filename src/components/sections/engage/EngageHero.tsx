'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EASING } from '@/lib/animation'

export function EngageHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0F1623]">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(15,22,35,0.95) 0%, rgba(15,22,35,0.7) 100%)',
          }}
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(200,216,232,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,216,232,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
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
            Uraan AI Flagship Platform
          </motion.p>

          <motion.h1
            className="font-display font-[800] text-[clamp(56px,10vw,96px)] leading-[1.05] tracking-[-0.03em] text-white"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: EASING.out }}
          >
            ENGAGE
          </motion.h1>

          <motion.p
            className="font-display font-[500] text-[clamp(16px,2vw,20px)] text-white/[0.55] tracking-[-0.01em] mt-2"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5, ease: EASING.out }}
          >
            Enhanced Network for Global Awareness and Guided Engagements
          </motion.p>

          <motion.p
            className="font-body text-[18px] text-white/[0.7] max-w-[600px] mt-6 leading-[1.75]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5, ease: EASING.out }}
          >
            A self-contained, AI-powered C4ISR platform built for defense forces, border agencies,
            and government operators. Complete command, control, intelligence, and UAV mission
            management — from a single, unified interface that works in any environment.
          </motion.p>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.4, ease: EASING.out }}
          >
            <Button href="/contact/engage" dark>
              Get in Touch &rarr;
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

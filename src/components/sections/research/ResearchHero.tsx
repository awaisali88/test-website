'use client'

import { motion } from 'framer-motion'
import { EASING } from '@/lib/animation'

export function ResearchHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0F1623]">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(15,22,35,0.95) 0%, rgba(15,22,35,0.7) 60%, rgba(15,22,35,0.3) 100%)' }} />
      </div>
      <div className="relative max-w-content mx-auto px-6 lg:px-20 py-32">
        <div className="max-w-[800px]">
          <motion.p className="font-body text-[11px] font-medium uppercase tracking-[0.14em] text-[#C8D8E8] mb-4" initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.4, ease: EASING.out }}>
            Uraan AI Research Center
          </motion.p>
          <motion.h1 className="font-display font-[800] text-[clamp(40px,8vw,72px)] leading-[1.05] tracking-[-0.03em] text-white" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8, ease: EASING.out }}>
            From research<br />to reality.
          </motion.h1>
          <motion.p className="font-body text-[18px] text-white/[0.72] max-w-[580px] mt-6 leading-[1.75]" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5, ease: EASING.out }}>
            Every capability Uraan AI has built — every module, every algorithm, every hardware system — began with research. Documented. Validated. Field-tested before it became a product.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

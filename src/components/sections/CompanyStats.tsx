'use client'

import { SectionLabel } from '@/components/ui/SectionLabel'
import { CountUp } from '@/components/ui/CountUp'
import { COMPANY_STATS } from '@/lib/constants'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'

export function CompanyStats() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#0A0D16] py-20">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center mb-12">
          <SectionLabel light>The Organisation</SectionLabel>
        </div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {COMPANY_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={`text-center ${
                i < COMPANY_STATS.length - 1
                  ? 'lg:border-r lg:border-white/10'
                  : ''
              }`}
            >
              <CountUp
                value={stat.value}
                className="font-display font-[800] text-[clamp(40px,5vw,64px)] text-white block"
              />
              <p className="font-body text-[14px] uppercase tracking-[0.1em] text-white/50 mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

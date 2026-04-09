'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Shield, Cpu, Wrench } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'

const REASONS = [
  { icon: Shield, title: 'Control the full stack', body: 'When you build the hardware and the software, you control every variable. No integration surprises. No third-party failure points. No foreign component risk.' },
  { icon: Cpu, title: 'Purpose-built performance', body: 'Off-the-shelf hardware is designed for general use. Uraan AI hardware is designed for one thing — your mission. The performance difference is not incremental. It is categorical.' },
  { icon: Wrench, title: 'Adapt without permission', body: 'When the mission changes, hardware built by someone else cannot always adapt. Hardware built by the same team that built the software can be updated, modified, and redeployed without third-party approval.' },
]

export function WhyHardwareMatters() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#0F1623] py-[100px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center">
          <ScrollReveal><SectionLabel light className="block mb-4">The Hardware Advantage</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-white">Software alone is not enough.</h2>
          </ScrollReveal>
        </div>

        <motion.div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12" variants={staggerContainer} initial="hidden" animate={gridInView ? 'visible' : 'hidden'}>
          {REASONS.map((r) => {
            const Icon = r.icon
            return (
              <motion.div key={r.title} variants={fadeUp}>
                <Icon size={32} className="text-[#C8D8E8]" />
                <h3 className="font-display font-[700] text-[16px] text-white mt-4">{r.title}</h3>
                <p className="font-body text-[14px] text-white/60 mt-2 leading-[1.6]">{r.body}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { EASING } from '@/lib/animation'

export function MissionStatement() {
  const ruleRef = useRef(null)
  const ruleInView = useInView(ruleRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-[840px] mx-auto px-6 text-center">
        <ScrollReveal>
          <SectionLabel className="block mb-6">What We Are</SectionLabel>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[800] text-[clamp(32px,4.5vw,56px)] leading-[1.1] tracking-[-0.025em] text-[#0F1623]">
            Not a drone company. Not a software vendor. A systems company.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <p className="font-body text-[18px] text-[#5A6464] max-w-[640px] mx-auto mt-6 leading-[1.75]">
            Uraan AI designs, manufactures, and deploys vertically integrated command and control
            systems alongside unmanned aerial vehicles — with every layer of the stack built
            in-house. No third-party modules. No bolt-on integrations. No dependency on foreign
            export licenses.
          </p>
        </ScrollReveal>

        <div ref={ruleRef} className="flex justify-center mt-10">
          <motion.div
            className="h-[1px] bg-[#D8DCD8]"
            style={{ width: 120, transformOrigin: 'center' }}
            initial={{ scaleX: 0 }}
            animate={ruleInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: EASING.out }}
          />
        </div>
      </div>
    </section>
  )
}

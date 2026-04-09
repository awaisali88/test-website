'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { EASING } from '@/lib/animation'

const FACTS = [
  { word: 'Zero', desc: 'Sovereign C4ISR platforms in South Asia or the Middle East' },
  { word: 'First', desc: 'Vertically integrated defense tech company in the region' },
  { word: 'Global', desc: 'No export restrictions on any Uraan AI product' },
]

export function InvestorsHero() {
  const ruleRef = useRef(null)
  const ruleInView = useInView(ruleRef, { once: true })

  return (
    <section className="bg-[#F0F2F0] pt-40 pb-20">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12">
          <ScrollReveal variant="slideRight">
            <span className="font-body text-[11px] font-medium uppercase tracking-[0.12em] text-[#8A9494] block mb-4">Investor Relations</span>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623] tracking-[-0.025em]">
              The sovereign defense<br />technology opportunity.
            </h1>
            <p className="font-body text-[18px] text-[#5A6464] max-w-[540px] mt-6 leading-[1.75]">
              Uraan AI is building the full-stack sovereign defense technology platform for South Asia, the Middle East, and global emerging markets — the first vertically integrated C4ISR and unmanned systems company in the region.
            </p>
            <p className="font-body text-[18px] text-[#5A6464] max-w-[540px] mt-4 leading-[1.75]">
              We build everything in-house. We depend on no foreign vendor, no export license, and no third-party integration. What we build, we own. And we can sell it anywhere in the world.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="slideLeft">
            <div className="bg-white border border-[#D8DCD8] rounded-lg p-8">
              {FACTS.map((fact, i) => (
                <div key={fact.word}>
                  <p className="font-display font-[800] text-[40px] text-[#0F1623]">{fact.word}</p>
                  <p className="font-body text-[13px] text-[#8A9494] mt-1">{fact.desc}</p>
                  {i < FACTS.length - 1 && <div className="h-[1px] bg-[#D8DCD8] my-5" />}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div ref={ruleRef} className="mt-12">
          <motion.div
            className="h-[1px] bg-[#D8DCD8] w-full"
            style={{ transformOrigin: 'left' }}
            initial={{ scaleX: 0 }}
            animate={ruleInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: EASING.out }}
          />
        </div>
      </div>
    </section>
  )
}

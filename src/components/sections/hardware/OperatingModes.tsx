'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'
import { Box, Layers, Link2, Info } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const MODES: { num: string; title: string; color: string; icon: LucideIcon; body: string; bestFor: string }[] = [
  { num: 'Mode 01', title: 'Standalone', color: '#4A9FD4', icon: Box, body: 'Uraan AI hardware operates fully independently — no software required. Sensors, communication systems, and field devices that function as self-contained units without any platform dependency.', bestFor: "Clients who need hardware only — integrated into their own existing systems or workflows" },
  { num: 'Mode 02', title: 'Full-Stack', color: '#00E87F', icon: Layers, body: 'Hardware and ENGAGE software working as one unified system. The complete Uraan AI platform — from airframes and handhelds to command terminals and communication hardware — all integrated natively and operating as a single system.', bestFor: "Clients deploying the full ENGAGE platform and requiring complete end-to-end capability" },
  { num: 'Mode 03', title: 'Third-Party Integrated', color: '#C8D8E8', icon: Link2, body: 'Uraan AI hardware ships with standard open protocols (MAVLink, CoT, STANAG) for baseline interoperability with existing third-party systems. Deep integration is available under commercial agreement — Uraan AI controls the scope and depth of integration on a contract-by-contract basis.', bestFor: "Clients with existing software infrastructure who need compatible, high-quality hardware" },
]

export function OperatingModes() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center max-w-[720px] mx-auto">
          <ScrollReveal><SectionLabel className="block mb-4">How Our Hardware Works</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Three modes.<br />One hardware platform.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[600px] mx-auto mt-4 leading-[1.7]">
              Uraan AI hardware is designed to fit your environment — whether you already have a software stack, want our full platform, or need hardware that operates completely independently.
            </p>
          </ScrollReveal>
        </div>

        <motion.div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12" variants={staggerContainer} initial="hidden" animate={gridInView ? 'visible' : 'hidden'}>
          {MODES.map((m) => {
            const Icon = m.icon
            return (
              <motion.div key={m.title} variants={fadeUp} className="bg-white border border-[#D8DCD8] rounded-lg overflow-hidden">
                <div className="h-1" style={{ backgroundColor: m.color }} />
                <div className="p-8">
                  <span className="font-body text-[13px] font-medium uppercase text-[#8A9494]">{m.num}</span>
                  <Icon size={40} style={{ color: m.color }} className="mt-4" />
                  <h3 className="font-display font-[700] text-[20px] text-[#0F1623] mt-4">{m.title}</h3>
                  <p className="font-body text-[14px] text-[#5A6464] mt-3 leading-[1.65]">{m.body}</p>
                  <p className="font-body text-[12px] font-medium text-[#8A9494] uppercase mt-5">Best for</p>
                  <p className="font-body text-[13px] font-medium text-[#0F1623]">{m.bestFor}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <ScrollReveal delay={0.4} className="mt-8">
          <div className="bg-[rgba(200,216,232,0.1)] border border-[#C8D8E8] rounded-md px-5 py-4 max-w-[860px] mx-auto flex items-start gap-3">
            <Info size={16} className="text-[#3A5A7A] mt-0.5 shrink-0" />
            <p className="font-body text-[13px] text-[#3A5A7A]">
              Baseline interoperability via standard protocols is included with all hardware. Deep third-party integration is available under commercial agreement.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

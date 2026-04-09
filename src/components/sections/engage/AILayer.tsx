'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Brain, Crosshair, Users, Film, FileText, Radio, Cpu, MessageSquare } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, scaleUp } from '@/lib/animation'

const AI_DOMAINS: { icon: LucideIcon; label: string }[] = [
  { icon: Brain, label: 'Mission Planning AI' },
  { icon: Crosshair, label: 'Threat Analysis AI' },
  { icon: Users, label: 'Force Planning AI' },
  { icon: Film, label: 'Scenario AI' },
  { icon: FileText, label: 'Document Intelligence' },
  { icon: Radio, label: 'Tactical Data Link AI' },
  { icon: Cpu, label: 'Decision Support' },
  { icon: MessageSquare, label: 'Natural Language Query' },
]

export function AILayer() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — AI Grid */}
          <ScrollReveal variant="slideRight" className="flex items-center">
            <motion.div
              ref={gridRef}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full"
              variants={staggerContainer}
              initial="hidden"
              animate={gridInView ? 'visible' : 'hidden'}
            >
              {AI_DOMAINS.map((domain) => {
                const Icon = domain.icon
                return (
                  <motion.div
                    key={domain.label}
                    variants={scaleUp}
                    className="bg-white border border-[#D8DCD8] rounded-md p-4 hover:border-[#0F1623] transition-colors"
                  >
                    <Icon size={20} className="text-[#0F1623]" />
                    <p className="font-body text-[12px] font-medium text-[#0F1623] mt-2">
                      {domain.label}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </ScrollReveal>

          {/* Right — Text */}
          <ScrollReveal variant="slideLeft">
            <SectionLabel className="block mb-4">AI Intelligence Layer</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              184 AI features.
              <br />
              Embedded, not added.
            </h2>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              AI is not a feature in ENGAGE — it is the substrate. Every module is built with AI
              capabilities from the ground up across eight intelligence domains. Operators get AI
              assistance at every stage of the mission cycle.
            </p>
            <div className="mt-6 space-y-2">
              {AI_DOMAINS.map((d) => {
                const Icon = d.icon
                return (
                  <div key={d.label} className="flex items-center gap-2">
                    <Icon size={14} className="text-[#0F1623]" />
                    <span className="font-body text-[14px] text-[#0F1623]">{d.label}</span>
                  </div>
                )
              })}
            </div>
            <p className="font-body text-[12px] italic text-[#8A9494] mt-6">
              All AI operates offline-first — no cloud dependency required for core AI functions.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

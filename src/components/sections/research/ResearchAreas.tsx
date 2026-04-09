'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { researchAreas } from '@/data/research-areas'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'

export function ResearchAreas() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal><SectionLabel className="block mb-4">Research Areas</SectionLabel></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Eight domains.<br />One mission.</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[560px] mt-4 leading-[1.7]">
            Uraan AI&apos;s research programs span eight capability domains — each directly connected to a product capability or hardware system we have built or are currently building.
          </p>
        </ScrollReveal>

        <motion.div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12" variants={staggerContainer} initial="hidden" animate={gridInView ? 'visible' : 'hidden'}>
          {researchAreas.map((area) => (
            <motion.div key={area.title} variants={fadeUp} className="bg-white border border-[#D8DCD8] rounded-lg overflow-hidden">
              <div className="flex">
                <div className="w-1 shrink-0" style={{ backgroundColor: area.color }} />
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between">
                    <span className="text-label text-[#8A9494]">{area.domain}</span>
                    <Badge variant={area.status === 'Active' ? 'success' : 'neutral'}>{area.status}</Badge>
                  </div>
                  <h3 className="font-display font-[700] text-[18px] text-[#0F1623] mt-3 tracking-[-0.01em]">{area.title}</h3>
                  <p className="font-body text-[13px] text-[#5A6464] mt-2 leading-[1.6]">{area.body}</p>
                  <p className="font-body text-[12px] font-medium mt-4" style={{ color: area.color }}>{area.contribution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

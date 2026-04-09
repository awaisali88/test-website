'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'
import { Monitor, CheckCircle, BookOpen, FileText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const CELLS: { color: string; icon: LucideIcon; title: string; body: string }[] = [
  { color: '#4A9FD4', icon: Monitor, title: 'Simulation-first', body: 'All research begins in simulation. We model the problem, test hypotheses, and iterate in controlled virtual environments before moving to physical hardware or field trials.' },
  { color: '#00E87F', icon: CheckCircle, title: 'Field-validated', body: 'Simulation findings are validated against real operational conditions. No capability is considered ready for product integration until it has performed under field conditions.' },
  { color: '#C8D8E8', icon: BookOpen, title: 'Standards-referenced', body: 'All research is conducted with reference to applicable military and international standards from the outset — not applied as a compliance checkbox at the end.' },
  { color: '#9B6DFF', icon: FileText, title: 'Documented', body: 'Every program produces internal research documentation — findings, methodology, validation results, and integration specifications — before any capability enters a product.' },
]

export function Methodology() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal><SectionLabel className="block mb-4">Methodology</SectionLabel></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">How we conduct research.</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[560px] mt-4 leading-[1.7]">
            Uraan AI research programs follow a consistent methodology across all eight domains — ensuring that findings are reproducible, standards-compliant, and directly applicable to product development.
          </p>
        </ScrollReveal>

        <motion.div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12" variants={staggerContainer} initial="hidden" animate={gridInView ? 'visible' : 'hidden'}>
          {CELLS.map((cell) => {
            const Icon = cell.icon
            return (
              <motion.div key={cell.title} variants={fadeUp} className="pt-6" style={{ borderTop: `2px solid ${cell.color}` }}>
                <Icon size={28} style={{ color: cell.color }} />
                <h3 className="font-display font-[700] text-[16px] text-[#0F1623] mt-[14px]">{cell.title}</h3>
                <p className="font-body text-[14px] text-[#5A6464] mt-2 leading-[1.6]">{cell.body}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

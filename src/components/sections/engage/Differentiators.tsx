'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'

const DIFFS = [
  {
    color: '#4A9FD4',
    title: 'Self-contained',
    body: 'Full functionality in isolated and disconnected networks. No internet dependency for any core operation.',
  },
  {
    color: '#00E87F',
    title: 'Offline-first',
    body: 'Designed for GPS-denied, network-denied, and communications-degraded environments. Syncs automatically when connectivity is restored.',
  },
  {
    color: '#9B6DFF',
    title: 'AI-native',
    body: '184 AI features built into every module from day one — not retrofitted. AI assists at every stage of the mission cycle.',
  },
  {
    color: '#E8A020',
    title: 'Sim-to-real',
    body: 'Plan and rehearse in simulation. Execute the exact same mission on live assets — on the same platform, without reconfiguration.',
  },
  {
    color: '#C8D8E8',
    title: 'Modular by design',
    body: 'Clients activate only the modules relevant to their mission. No forced adoption of unneeded capability.',
  },
  {
    color: '#E84040',
    title: 'Multi-standard',
    body: 'Native MAVLink, STANAG 4586, CoT, Link 16, and MIL-STD-2525D — interoperable with allied and legacy platforms out of the box.',
  },
]

export function Differentiators() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center">
          <ScrollReveal>
            <SectionLabel className="block mb-4">Why ENGAGE</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              Not legacy software.
              <br />
              Not a point solution.
            </h2>
          </ScrollReveal>
        </div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {DIFFS.map((d) => (
            <motion.div key={d.title} variants={fadeUp} className="py-6 px-7" style={{ borderLeft: `3px solid ${d.color}` }}>
              <h3 className="font-display font-[700] text-[16px] text-[#0F1623]">{d.title}</h3>
              <p className="font-body text-[14px] text-[#5A6464] mt-2 leading-[1.6]">{d.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

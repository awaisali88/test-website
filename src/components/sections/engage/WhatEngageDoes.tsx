'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'

const STATEMENTS = [
  {
    color: '#4A9FD4',
    number: 'C4ISR',
    title: 'Complete command and control',
    body: 'From situational awareness and ORBAT management to live mission execution — ENGAGE covers the full command cycle in a single unified interface.',
  },
  {
    color: '#00E87F',
    number: 'UAV',
    title: 'Full fleet command',
    body: 'Plan, launch, and control unmanned aerial vehicles across 30+ platforms — including autonomous swarm operations and sim-to-real mission execution.',
  },
  {
    color: '#9B6DFF',
    number: 'AI',
    title: 'Intelligence at every layer',
    body: 'AI-native decision support, threat analysis, and natural language query — embedded across every module, not bolted on as an afterthought.',
  },
]

export function WhatEngageDoes() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center max-w-[800px] mx-auto">
          <ScrollReveal>
            <SectionLabel className="block mb-4">The Platform</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              One platform.
              <br />
              Every mission.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[18px] text-[#5A6464] max-w-[680px] mx-auto mt-4 leading-[1.75]">
              ENGAGE is a modular, self-contained C4ISR platform that gives operators complete
              command, control, and intelligence capability — from a single interface that works in
              any environment, connected or not.
            </p>
          </ScrollReveal>
        </div>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {STATEMENTS.map((s) => (
            <motion.div key={s.number} variants={fadeUp}>
              <div className="h-[2px] mb-6" style={{ backgroundColor: s.color }} />
              <span
                className="font-display font-[800] text-[48px] tracking-[-0.02em]"
                style={{ color: s.color }}
              >
                {s.number}
              </span>
              <h3 className="font-display font-[700] text-[16px] text-[#0F1623] mt-3">
                {s.title}
              </h3>
              <p className="font-body text-[14px] text-[#5A6464] mt-2 leading-[1.6]">{s.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

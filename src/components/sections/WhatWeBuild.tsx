'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CAPABILITY_PILLARS } from '@/lib/constants'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'
import { Monitor, Wind, Cpu, Brain, type LucideIcon } from 'lucide-react'
import Link from 'next/link'

const ICONS: Record<string, LucideIcon> = {
  Monitor,
  Wind,
  Cpu,
  Brain,
}

export function WhatWeBuild() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal>
          <SectionLabel className="block mb-4">What We Build</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623] max-w-[600px]">
            The full stack.
            <br />
            Every layer in-house.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[560px] mt-6 leading-[1.7]">
            From airframes to AI — Uraan AI builds every component, every system, and every
            integration that makes C4ISR and unmanned operations possible. Nothing outsourced.
            Nothing dependent on a third party.
          </p>
        </ScrollReveal>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {CAPABILITY_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.icon]
            return (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                className="group bg-white border border-[#D8DCD8] rounded-lg overflow-hidden hover:shadow-light-md hover:-translate-y-1 transition-all duration-200"
              >
                <div className="h-[3px]" style={{ backgroundColor: pillar.color }} />
                <div className="p-7">
                  {Icon && <Icon size={40} style={{ color: pillar.color }} />}
                  <h3 className="font-display font-[700] text-[20px] text-[#0F1623] mt-5 tracking-[-0.01em]">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-[14px] text-[#5A6464] mt-[10px] leading-[1.6]">
                    {pillar.body}
                  </p>
                  <Link
                    href={pillar.link}
                    className="font-body text-[13px] font-medium mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 block"
                    style={{ color: pillar.color }}
                  >
                    Learn more &rarr;
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <ScrollReveal delay={0.3} className="mt-10">
          <Link
            href="/capabilities"
            className="font-body text-[14px] font-medium text-[#5A6464] hover:text-[#0F1623] transition-colors"
          >
            Explore What We Build &rarr;
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}

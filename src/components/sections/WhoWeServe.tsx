'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SECTORS } from '@/lib/constants'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'
import { Shield, Building2, Zap, Lock, Map, Search, type LucideIcon } from 'lucide-react'
import Link from 'next/link'

const ICONS: Record<string, LucideIcon> = {
  Shield,
  Building2,
  Zap,
  Lock,
  Map,
  Search,
}

export function WhoWeServe() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal>
          <SectionLabel className="block mb-4">Who We Serve</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
            Defense-first.
            <br />
            Not defense-only.
          </h2>
        </ScrollReveal>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {SECTORS.map((sector) => {
            const Icon = ICONS[sector.icon]
            return (
              <motion.div key={sector.title} variants={fadeUp}>
                {Icon && <Icon size={28} className="text-[#0F1623]" />}
                <h3 className="font-display font-[500] text-[16px] text-[#0F1623] mt-[14px]">
                  {sector.title}
                </h3>
                <p className="font-body text-[14px] text-[#5A6464] mt-2">{sector.body}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <ScrollReveal delay={0.3} className="mt-10">
          <Link
            href="/verticals"
            className="font-body text-[14px] font-medium text-[#5A6464] hover:text-[#0F1623] transition-colors"
          >
            See All Industries We Serve &rarr;
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}

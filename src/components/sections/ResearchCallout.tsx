'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { RESEARCH_TAGS } from '@/lib/constants'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'
import Link from 'next/link'

export function ResearchCallout() {
  const tagsRef = useRef(null)
  const tagsInView = useInView(tagsRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#0F1623] py-20">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 lg:gap-16">
          {/* Left */}
          <ScrollReveal variant="slideRight">
            <SectionLabel light className="block mb-4">
              Research Foundation
            </SectionLabel>
            <h2 className="font-display font-[700] text-[clamp(28px,3.5vw,36px)] leading-[1.15] tracking-[-0.02em] text-white">
              Every product starts
              <br />
              with research.
            </h2>
            <p className="font-body text-[15px] text-white/[0.65] max-w-[460px] mt-4 leading-[1.7]">
              Uraan AI does not build from pitch decks. Every capability in our platform and
              hardware is backed by documented research — from geospatial intelligence to GPS-denied
              navigation to AI for tactical decision support.
            </p>
          </ScrollReveal>

          {/* Right */}
          <div>
            <motion.div
              ref={tagsRef}
              className="flex flex-wrap gap-2 mb-8"
              variants={staggerContainer}
              initial="hidden"
              animate={tagsInView ? 'visible' : 'hidden'}
            >
              {RESEARCH_TAGS.map((tag) => (
                <motion.span
                  key={tag}
                  variants={fadeUp}
                  className="font-body text-[12px] font-medium text-white bg-white/[0.08] border border-white/[0.15] px-[14px] py-[6px] rounded-full"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            <ScrollReveal variant="fadeUp" delay={0.5}>
              <Link
                href="/research"
                className="font-body text-[14px] font-medium text-[#C8D8E8] hover:text-white transition-colors"
              >
                Visit the Research Center &rarr;
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

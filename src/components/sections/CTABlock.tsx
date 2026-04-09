'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface CTABlockProps {
  label?: string
  headline: string
  body: string
  primaryText: string
  primaryHref: string
  secondaryText?: string
  secondaryHref?: string
  dark?: boolean
}

export function CTABlock({
  label,
  headline,
  body,
  primaryText,
  primaryHref,
  secondaryText,
  secondaryHref,
  dark = false,
}: CTABlockProps) {
  return (
    <section
      className={`py-[120px] ${dark ? 'bg-[#0F1623]' : 'bg-[#F0F2F0]'}`}
    >
      <div className="max-w-[640px] mx-auto px-6 text-center">
        {label && (
          <ScrollReveal>
            <SectionLabel light={dark} className="block mb-6">
              {label}
            </SectionLabel>
          </ScrollReveal>
        )}

        <ScrollReveal delay={0.1}>
          <h2
            className={`font-display font-[800] text-[clamp(32px,4vw,48px)] leading-[1.1] tracking-[-0.025em] ${
              dark ? 'text-white' : 'text-[#0F1623]'
            }`}
          >
            {headline}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p
            className={`font-body text-[16px] max-w-[480px] mx-auto mt-4 leading-[1.7] ${
              dark ? 'text-white/60' : 'text-[#5A6464]'
            }`}
          >
            {body}
          </p>
        </ScrollReveal>

        <ScrollReveal variant="scaleUp" delay={0.35} className="mt-8">
          <Button href={primaryHref} dark={dark}>
            {primaryText}
          </Button>
        </ScrollReveal>

        {secondaryText && secondaryHref && (
          <ScrollReveal delay={0.4} className="mt-4">
            <Link
              href={secondaryHref}
              className={`font-body text-[14px] hover:underline transition-colors ${
                dark ? 'text-white/40 hover:text-white/70' : 'text-[#5A6464] hover:text-[#0F1623]'
              }`}
            >
              {secondaryText}
            </Link>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}

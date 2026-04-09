'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const CARDS = [
  { word: 'Zero', label: 'Sovereign C4ISR vendors in South Asia or Middle East', body: 'Every C4ISR system currently deployed across South Asia and the Middle East is imported — from the US, UK, France, Turkey, or China. No regional sovereign alternative exists. Until now.' },
  { word: 'None', label: 'Regional alternatives free of export restrictions', body: 'Western defense technology vendors operate under ITAR, EAR, and foreign policy constraints that limit or block sales to large portions of the very markets that need this technology most. Uraan AI carries no such restrictions.' },
  { word: 'First', label: 'Full-stack sovereign defense tech in the region', body: 'Hardware, firmware, software, and platform — all built in-house, in Pakistan, with no dependency on any foreign component, vendor, or government approval. This is the first company of this kind in the region.' },
]

export function MarketOpportunity() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal><SectionLabel className="block mb-4">The Opportunity</SectionLabel></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">A market underserved<br />by design.</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[620px] mt-4 leading-[1.7]">
            The global defense and security technology market is one of the largest in the world — yet vast portions of it remain entirely dependent on Western systems that carry export restrictions, foreign policy conditions, and years-long procurement cycles. South Asia, the Middle East, and Southeast Asia collectively represent hundreds of millions of people and dozens of governments with urgent, unmet defense technology needs. That structural gap is the opportunity.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
          {CARDS.map((card) => (
            <ScrollReveal key={card.word}>
              <div className="bg-white border border-[#D8DCD8] rounded-lg p-8">
                <p className="font-display font-[800] text-[48px] text-[#0F1623]">{card.word}</p>
                <p className="font-body text-[12px] font-medium uppercase tracking-[0.1em] text-[#8A9494] mt-1">{card.label}</p>
                <div className="h-[1px] bg-[#D8DCD8] my-5" />
                <p className="font-body text-[14px] text-[#5A6464] leading-[1.6]">{card.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Callout Strip */}
        <ScrollReveal delay={0.3} className="mt-12">
          <div className="bg-[#0F1623] rounded-lg p-12 text-center">
            <p className="font-display font-[500] text-[clamp(16px,2vw,20px)] text-white leading-[1.5] tracking-[-0.01em] max-w-[800px] mx-auto">
              The Baykar model — a single country building sovereign drone and C4I technology — created a multi-billion dollar company and changed the geopolitics of three active conflicts. South Asia and the Middle East have no Baykar. Not yet.
            </p>
            <p className="font-body text-[14px] text-[#C8D8E8] mt-4">Uraan AI is building that platform.</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

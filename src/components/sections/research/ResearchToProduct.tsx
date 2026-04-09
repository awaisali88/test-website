'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { researchExamples } from '@/data/research-examples'

const PHASES = ['Problem Definition', 'Research Program', 'Validation', 'Integration', 'Deployment']

export function ResearchToProduct() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center max-w-[720px] mx-auto">
          <ScrollReveal><SectionLabel className="block mb-4">The Path</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Every product started<br />as a research question.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[600px] mx-auto mt-4 leading-[1.7]">
              The path from research to product at Uraan AI follows a documented five-phase process. No capability enters a product until it has cleared every phase.
            </p>
          </ScrollReveal>
        </div>

        {/* Phase Flow */}
        <ScrollReveal delay={0.3} className="mt-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {PHASES.map((phase, i) => (
              <div key={phase} className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full border-2 border-[#0F1623] flex items-center justify-center">
                    <span className="font-display font-[700] text-[12px] text-[#0F1623]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <span className="font-display font-[700] text-[12px] text-[#0F1623] text-center max-w-[90px]">{phase}</span>
                </div>
                {i < PHASES.length - 1 && <div className="hidden sm:block w-8 h-[2px] border-t-2 border-dashed border-[#D8DCD8]" />}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Examples */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-16">
          {researchExamples.map((ex) => (
            <ScrollReveal key={ex.research}>
              <div className="bg-white border border-[#D8DCD8] rounded-lg p-6">
                <span className="text-label text-[#8A9494] block">Research</span>
                <p className="font-display font-[700] text-[15px] text-[#0F1623] mt-2">{ex.research}</p>
                <div className="text-[#C8D8E8] my-3">&rarr;</div>
                <span className="text-label text-[#8A9494] block">Product Capability</span>
                <p className="font-display font-[700] text-[15px] text-[#0F1623] mt-2">{ex.product}</p>
                <div className="mt-4">
                  <Badge variant={ex.phaseStatus === 'deployed' ? 'success' : 'info'}>{ex.phase}</Badge>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

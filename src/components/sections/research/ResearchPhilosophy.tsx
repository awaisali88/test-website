'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const PILLARS = [
  { color: '#4A9FD4', title: 'Simulation before field', body: 'Every research program begins in simulation. We validate in controlled environments before we ever deploy in the field. This reduces risk and accelerates the path to reliable capability.' },
  { color: '#00E87F', title: 'Standards-referenced', body: 'All research is conducted with reference to applicable military and international standards. What we build will interoperate with allied systems — that requirement shapes our research from the first day.' },
  { color: '#9B6DFF', title: 'Documented and reproducible', body: 'Research that cannot be documented is not research — it is guesswork. Every program produces documented findings that feed directly into product development.' },
]

export function ResearchPhilosophy() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal variant="slideRight">
            <SectionLabel className="block mb-4">Our Approach</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Research first.<br />Products second.</h2>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[500px] mt-4 leading-[1.7]">
              Uraan AI does not start with a product roadmap and work backward into research. We start with a problem — a gap in capability, a limitation in existing systems, an unmet operational need — and we research it until we understand it completely. Only then do we build.
            </p>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[500px] mt-4 leading-[1.7]">
              This sequence matters. It means every Uraan AI product carries the weight of validated research behind it — not assumption.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="slideLeft">
            <div className="space-y-8">
              {PILLARS.map((p) => (
                <div key={p.title} className="pl-6" style={{ borderLeft: `3px solid ${p.color}` }}>
                  <h3 className="font-display font-[700] text-[16px] text-[#0F1623]">{p.title}</h3>
                  <p className="font-body text-[14px] text-[#5A6464] mt-[6px] leading-[1.6]">{p.body}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

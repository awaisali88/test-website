'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Layers, MapPin, Zap } from 'lucide-react'

const MOATS = [
  { color: '#4A9FD4', icon: Layers, title: 'Vertical integration', body: 'Uraan AI designs, manufactures, and maintains every layer of the stack. No third-party dependency means no integration risk, no vendor lock-in, and no single point of failure outside our control.', points: ['Hardware to AI — all in-house', 'No export license dependency on any component', 'Faster iteration than multi-vendor systems'] },
  { color: '#00E87F', icon: MapPin, title: 'Regional sovereignty', body: 'Built in Pakistan for South Asian operators. Uraan AI can legally sell, deploy, and support in markets where US, UK, and Israeli vendors face export restrictions or political constraints.', points: ['No ITAR / EAR restrictions', 'No foreign government approval required', 'Regional manufacturing cost advantage'] },
  { color: '#E8A020', icon: Zap, title: 'First-mover position', body: 'No sovereign C4ISR platform exists in South Asia. The market is currently served by imported legacy systems. Uraan AI is building the indigenous alternative as defense sovereignty becomes a stated priority across every regional government.', points: ['No direct regional competitor', 'Government-priority alignment', 'Platform network effects as client base grows'] },
]

export function TheMoat() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center">
          <ScrollReveal><SectionLabel className="block mb-4">Competitive Advantage</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">The moat.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[560px] mx-auto mt-4 leading-[1.7]">
              Three structural advantages that compound over time and are difficult — not merely expensive — for competitors to replicate.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
          {MOATS.map((m) => {
            const Icon = m.icon
            return (
              <ScrollReveal key={m.title}>
                <div className="bg-white border border-[#D8DCD8] rounded-lg overflow-hidden">
                  <div className="h-1" style={{ backgroundColor: m.color }} />
                  <div className="p-8">
                    <Icon size={32} style={{ color: m.color }} />
                    <h3 className="font-display font-[700] text-[20px] text-[#0F1623] mt-5">{m.title}</h3>
                    <p className="font-body text-[14px] text-[#5A6464] mt-3 leading-[1.6]">{m.body}</p>
                    <ul className="mt-5 space-y-2">
                      {m.points.map((p) => (
                        <li key={p} className="font-body text-[13px] text-[#5A6464]">&middot; {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

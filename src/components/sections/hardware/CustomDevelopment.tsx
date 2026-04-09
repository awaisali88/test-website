'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const STEPS = [
  { num: '01', title: 'Requirements', desc: 'Define the mission, environment, and technical constraints' },
  { num: '02', title: 'Specification', desc: 'Hardware specification, component selection, and architecture design' },
  { num: '03', title: 'Prototype', desc: 'Design, fabrication, and iterative testing against requirements' },
  { num: '04', title: 'Delivery', desc: 'Production, field testing, and ongoing support' },
]

const FLOW_NODES = ['MISSION REQUIREMENT', 'SPECIFICATION', 'PROTOTYPE', 'FIELD TESTING', 'PRODUCTION']

export function CustomDevelopment() {
  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16">
          <ScrollReveal variant="slideRight">
            <SectionLabel className="block mb-4">Custom Development</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              If the hardware<br />doesn&apos;t exist — we build it.
            </h2>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[500px] mt-4 leading-[1.7]">
              Every Uraan AI product started as a custom requirement. Our hardware engineering team works from mission requirements through to field-deployable systems — handling the full development lifecycle in-house.
            </p>
            <div className="mt-8 space-y-6">
              {STEPS.map((step) => (
                <div key={step.num} className="flex gap-4 items-start">
                  <span className="font-mono text-[13px] text-[#8A9494] mt-0.5">{step.num}</span>
                  <div>
                    <p className="font-display font-[700] text-[16px] text-[#0F1623]">{step.title}</p>
                    <p className="font-body text-[13px] text-[#5A6464] mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="slideLeft" className="flex items-center justify-center">
            <svg viewBox="0 0 280 440" className="w-full max-w-[280px]" fill="none">
              {FLOW_NODES.map((node, i) => (
                <g key={node}>
                  <rect x="20" y={i * 90 + 10} width="240" height="44" rx="8" fill="white" stroke="#D8DCD8" />
                  <text x="140" y={i * 90 + 37} textAnchor="middle" fill="#0F1623" fontSize="11" fontFamily="Inter" fontWeight="500">
                    {node}
                  </text>
                  {i < FLOW_NODES.length - 1 && (
                    <line x1="140" y1={i * 90 + 54} x2="140" y2={(i + 1) * 90 + 10} stroke="#C8D8E8" strokeWidth="2" strokeDasharray="6 4" />
                  )}
                </g>
              ))}
            </svg>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

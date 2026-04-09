'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const PHASES = [
  { label: 'Foundation', filled: true },
  { label: 'Core Platform', filled: true },
  { label: 'ENGAGE Modules', filled: true },
  { label: 'Integration & Testing', active: true },
  { label: 'Deployment', upcoming: true },
  { label: 'Scale', upcoming: true },
]

const STACK = [
  { label: 'AI INTELLIGENCE LAYER', sub: 'ENGAGE Intel — 184 AI features', color: '#9B6DFF' },
  { label: 'MISSION CONTROL PLATFORM', sub: 'ENGAGE — C4ISR Platform', color: '#C8D8E8' },
  { label: 'SOFTWARE & FIRMWARE', sub: 'Mission software, GCS, embedded firmware', color: '#4A9FD4' },
  { label: 'COMMUNICATION SYSTEMS', sub: 'Datalinks, radios, encryption, networking', color: '#00E87F' },
  { label: 'HARDWARE', sub: 'Airframes, propulsion, payloads, electronics', color: '#0F1623' },
]

export function WhatWereBuilding() {
  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal variant="slideRight">
            <SectionLabel className="block mb-4">What We Are Building</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">The full stack.<br />All in-house.</h2>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[520px] mt-4 leading-[1.7]">
              Uraan AI is not a drone manufacturer that added software. It is not a software company that contracted hardware. It is a vertically integrated systems company — building from the airframe up to the AI intelligence layer, entirely in-house.
            </p>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[520px] mt-4 leading-[1.7]">
              This is the same model that made Baykar, Anduril, and Leonardo defensible businesses. The difference is that Uraan AI is building it for a market those companies cannot legally serve.
            </p>

            {/* Build Stage */}
            <div className="mt-10">
              <span className="text-label text-[#8A9494] block mb-4">Platform Build Stage</span>
              <div className="flex items-center gap-0">
                {PHASES.map((p, i) => (
                  <div key={p.label} className="flex items-center">
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          p.filled ? 'bg-[#00E87F] border-[#00E87F]' :
                          p.active ? 'bg-[#C8D8E8] border-[#C8D8E8] animate-pulse' :
                          'bg-transparent border-[#8A9494]'
                        }`}
                      />
                      <span className="font-body text-[9px] text-[#8A9494] text-center max-w-[60px]">{p.label}</span>
                    </div>
                    {i < PHASES.length - 1 && <div className="w-6 h-[1px] bg-[#D8DCD8] mb-3" />}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Stack Diagram */}
          <ScrollReveal variant="slideLeft" className="flex items-center">
            <div className="w-full space-y-2">
              {STACK.map((layer) => (
                <div
                  key={layer.label}
                  className="rounded-md p-4 px-6"
                  style={{
                    backgroundColor: `${layer.color}20`,
                    borderLeft: `4px solid ${layer.color}`,
                  }}
                >
                  <p className="font-display font-[700] text-[13px]" style={{ color: layer.color === '#0F1623' ? '#0F1623' : layer.color }}>{layer.label}</p>
                  <p className="font-body text-[12px] text-[#8A9494] mt-0.5">{layer.sub}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

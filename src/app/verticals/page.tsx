'use client'

import { useState } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

const CATEGORIES = [
  { id: 'defense', label: 'Defense & Security', sectors: ['Military / Armed Forces', 'Border Security & Management', 'Counter-terrorism & Internal Security', 'Coast Guard & Maritime Security', 'Intelligence Agencies'] },
  { id: 'government', label: 'Government & Civil', sectors: ['Municipal & City Government', 'National Infrastructure Protection', 'Emergency Management & Disaster Response', 'Law Enforcement', 'Customs & Immigration Control'] },
  { id: 'semi-gov', label: 'Semi-Government', sectors: ['Energy & Power Infrastructure', 'Water & Resource Management', 'Transportation & Logistics Authorities', 'Port & Airport Security Authorities'] },
  { id: 'private', label: 'Private Sector', sectors: ['Industrial & Factory Security', 'Private Area & Estate Security', 'Critical Infrastructure', 'Private Security & Investigation Firms', 'Oil & Gas', 'Mining Operations Security', 'Large-Scale Agricultural Operations'] },
  { id: 'research', label: 'Research & Scientific', sectors: ['Scientific & Polar Research Expeditions', 'Environmental & Climate Monitoring', 'Wildlife & Conservation Survey Operations'] },
]

export default function VerticalsPage() {
  const [active, setActive] = useState('defense')

  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Who We Serve</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">Defense-first.<br />Not defense-only.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-body-lg text-[#5A6464] max-w-[560px] mt-4">
              Uraan AI products serve defense, government, semi-government, private, and research sectors worldwide.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          {/* Tab Nav */}
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`font-body text-[14px] font-medium px-4 py-2 rounded-md transition-all ${
                  active === cat.id
                    ? 'bg-[#0F1623] text-white'
                    : 'bg-transparent border border-[#D8DCD8] text-[#5A6464] hover:border-[#0F1623]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sectors */}
          {CATEGORIES.map((cat) => (
            cat.id === active && (
              <div key={cat.id}>
                <h2 className="font-display font-[700] text-h2 text-[#0F1623] mb-8">{cat.label}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.sectors.map((sector) => (
                    <div key={sector} className="bg-[#F0F2F0] rounded-md p-5">
                      <p className="font-body text-[14px] font-medium text-[#0F1623]">{sector}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </section>

      <section className="bg-[#F0F2F0] py-[120px]">
        <div className="max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Modular platform. Any mission.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">ENGAGE adapts to your sector, your mission, and your environment. Activate only the modules you need.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="mt-8"><Button href="/contact">Discuss your use case</Button></ScrollReveal>
        </div>
      </section>
    </main>
  )
}

'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const COMPARABLES = [
  { company: 'Baykar', model: 'UAVs + GCS — full in-house, Turkish sovereign tech', outcome: '~$7B valuation, TB2 in 3 active conflict zones' },
  { company: 'Anduril', model: 'Autonomous systems + Lattice, US sovereign defense tech', outcome: "$14B valuation, Series F, DoD's preferred NDS vendor" },
  { company: 'Palantir', model: 'Defense data platform, Software-first, gov-first', outcome: '$80B+ public market cap, AIP deployed in NATO ops' },
  { company: 'Leonardo', model: 'Italian C4ISR + UAVs + EW, EU sovereign defense systems', outcome: '\u20AC14B market cap, NATO and allied deployments' },
]

export function ComparableOutcomes() {
  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal><SectionLabel className="block mb-4">Comparable Outcomes</SectionLabel></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">The model has<br />been proven.</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[620px] mt-4 leading-[1.7]">
            The vertically integrated defense technology model — hardware, software, and platform built in-house by a single company — has produced some of the most significant outcomes in modern defense investment. Uraan AI is building the same model for a market none of these companies can access.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="mt-10">
          <div className="overflow-x-auto rounded-t-lg border border-[#D8DCD8]">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#0F1623]">
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Company</th>
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Model</th>
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {COMPARABLES.map((c, i) => (
                  <tr key={c.company} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F4]'}>
                    <td className="px-4 py-3 font-display font-[700] text-[14px] text-[#0F1623]">{c.company}</td>
                    <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">{c.model}</td>
                    <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">{c.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Uraan AI Row */}
          <div className="bg-[#0F1623] rounded-b-lg border-t-2 border-[#C8D8E8] px-6 py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="font-display font-[700] text-[16px] text-[#C8D8E8]">Uraan AI</p>
                <p className="font-body text-[13px] text-white/50">Full C4ISR + UAV — sovereign South Asia</p>
              </div>
              <div className="sm:text-right">
                <p className="font-display font-[700] text-[16px] text-[#C8D8E8]">Building now.</p>
                <p className="font-body text-[13px] text-white/50">South Asia&apos;s first sovereign C4ISR platform.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4} className="mt-4">
          <p className="font-body text-[11px] text-[#8A9494] italic">
            Valuations and figures cited are publicly reported estimates for reference purposes only. Uraan AI makes no representation regarding its own valuation or fundraising status.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

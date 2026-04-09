'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Lock } from 'lucide-react'
import Link from 'next/link'

const STANDARDS = [
  { code: 'MAVLink 1.0 / 2.0', domain: 'UAV Communication', support: 'Included' },
  { code: 'STANAG 4586', domain: 'UAV Interoperability', support: 'Included' },
  { code: 'CoT / ATAK', domain: 'Situational Aware.', support: 'Included' },
  { code: 'MIL-STD-1553', domain: 'Avionics Data Bus', support: 'Included' },
  { code: 'Link 16 / JTIDS', domain: 'Tactical Data Link', support: 'By Agreement' },
  { code: 'PDL-17', domain: 'Pakistan Data Link', support: 'Included' },
  { code: 'STANAG 4607', domain: 'Ground Moving Target', support: 'By Agreement' },
  { code: 'AES-256', domain: 'Encryption', support: 'Included' },
]

export function Interoperability() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal><SectionLabel className="block mb-4">Interoperability</SectionLabel></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Standard protocols.<br />Controlled integration.</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[600px] mt-4 leading-[1.7]">
            Uraan AI hardware is built on internationally recognised defense communication standards. This ensures baseline interoperability with allied systems, legacy platforms, and third-party software out of the box — while deeper integration is available under commercial agreement.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-10">
          <div className="overflow-x-auto rounded-lg border border-[#D8DCD8]">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#0F1623]">
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Protocol / Standard</th>
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Domain</th>
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Baseline Support</th>
                </tr>
              </thead>
              <tbody>
                {STANDARDS.map((s, i) => (
                  <tr key={s.code} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F4]'}>
                    <td className="px-4 py-3 font-mono text-[13px] text-[#0F1623]">{s.code}</td>
                    <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">{s.domain}</td>
                    <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">
                      {s.support === 'By Agreement' ? (
                        <span className="flex items-center gap-1 text-[#8A9494]">
                          <Lock size={12} /> By Agreement
                        </span>
                      ) : s.support}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Policy Statement */}
        <ScrollReveal delay={0.3} className="mt-8">
          <div className="bg-[#0F1623] rounded-lg p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-6 items-center">
              <p className="font-body text-[16px] text-white leading-[1.7]">
                Baseline interoperability via standard protocols is included with all Uraan AI hardware products. Deep integration with third-party systems — including custom API access, classified protocol support, and advanced ENGAGE connectivity — is available under commercial agreement.
              </p>
              <div className="lg:text-right">
                <Link href="/contact/engage" className="font-body text-[14px] font-medium text-[#C8D8E8] hover:text-white transition-colors">
                  Discuss integration requirements &rarr;
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

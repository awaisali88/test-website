'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const STANDARDS = [
  { code: 'MIL-STD-2525D', name: 'Common Warfighting Symbology', domain: 'Military Symbology' },
  {
    code: 'APP-6',
    name: 'NATO Military Symbology for Land Based Systems',
    domain: 'Military Symbology',
  },
  { code: 'MAVLink 1.0/2.0', name: 'Micro Air Vehicle Link', domain: 'UAV Communication' },
  {
    code: 'STANAG 4586',
    name: 'UAV Control System Interoperability',
    domain: 'UAV Integration',
  },
  {
    code: 'CoT / ATAK',
    name: 'Cursor on Target / Android Team Awareness',
    domain: 'Situational Aware.',
  },
  { code: 'Link 16', name: 'Tactical Data Link', domain: 'Data Links' },
  { code: 'PDL-17', name: 'Pakistan Data Link 17', domain: 'Data Links' },
  { code: 'ROS2', name: 'Robot Operating System 2', domain: 'UAV Autonomy' },
  {
    code: 'JTIDS',
    name: 'Joint Tactical Info Distribution System',
    domain: 'Communications',
  },
]

const PROTOCOL_BADGES = ['ATAK', 'MAVLink', 'Link 16', 'CoT']

export function Standards() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal>
          <SectionLabel className="block mb-4">Standards &amp; Interoperability</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
            Built to the standard.
            <br />
            Interoperable by design.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[640px] mt-4 leading-[1.7]">
            ENGAGE implements the full suite of NATO and international defense communication
            standards — ensuring interoperability with allied systems, legacy platforms, and
            multi-vendor environments.
          </p>
        </ScrollReveal>

        {/* Standards Table */}
        <ScrollReveal delay={0.2} className="mt-10">
          <div className="overflow-x-auto rounded-lg border border-[#D8DCD8]">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#0F1623]">
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">
                    Standard
                  </th>
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">
                    Full Name
                  </th>
                  <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">
                    Domain
                  </th>
                </tr>
              </thead>
              <tbody>
                {STANDARDS.map((s, i) => (
                  <tr
                    key={s.code}
                    className={i % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F4]'}
                  >
                    <td className="px-4 py-3 font-mono text-[13px] text-[#0F1623]">{s.code}</td>
                    <td className="px-4 py-3 font-body text-[13px] text-[#0F1623]">{s.name}</td>
                    <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">{s.domain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Interop Callout */}
        <ScrollReveal delay={0.3} className="mt-8">
          <div className="bg-[#0F1623] rounded-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
              <p className="font-body text-[16px] text-white leading-[1.7]">
                ENGAGE operates natively alongside ATAK, CoT-based systems, NATO BMS platforms, and
                allied UAV fleets — no middleware required.
              </p>
              <div className="flex flex-wrap gap-2">
                {PROTOCOL_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="font-body text-[12px] font-medium uppercase text-white bg-white/[0.08] border border-white/[0.15] px-3 py-1.5 rounded"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

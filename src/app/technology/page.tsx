import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Lock } from 'lucide-react'

export const metadata: Metadata = { title: 'Technology', description: 'How Uraan AI builds defense technology — architecture principles, standards compliance, and security.' }

const PRINCIPLES = [
  { title: 'Offline-first', body: 'Every system operates fully in disconnected environments. No internet dependency for any core function.' },
  { title: 'GPS-denied capable', body: 'All navigation and positioning systems include fallback modes for GPS-denied operations.' },
  { title: 'Edge computing', body: 'Processing happens at the edge — on the device, on the drone, on the terminal. No cloud dependency.' },
  { title: 'AI-native', body: 'AI is built into every layer from the ground up — not retrofitted as an add-on.' },
  { title: 'Air-gap deployable', body: 'Complete platform functionality in fully isolated, air-gapped networks.' },
]

const STANDARDS = [
  { code: 'MIL-STD-2525D', domain: 'Military Symbology', support: 'Implemented' },
  { code: 'APP-6', domain: 'NATO Symbology', support: 'Implemented' },
  { code: 'MAVLink 1.0/2.0', domain: 'UAV Communication', support: 'Implemented' },
  { code: 'STANAG 4586', domain: 'UAV Interoperability', support: 'Implemented' },
  { code: 'CoT / ATAK', domain: 'Situational Awareness', support: 'Implemented' },
  { code: 'Link 16', domain: 'Tactical Data Link', support: 'By Agreement' },
  { code: 'PDL-17', domain: 'Pakistan Data Link', support: 'Implemented' },
  { code: 'AES-256', domain: 'Encryption', support: 'Implemented' },
]

export default function TechnologyPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">How We Build It</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">Architecture for<br />the real world.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-body-lg text-[#5A6464] max-w-[560px] mt-4">
              Every Uraan AI system is designed for the worst-case operational environment — not the demo room.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Architecture Principles */}
      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Architecture Principles</SectionLabel></ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {PRINCIPLES.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.05}>
                <div className="border-t-2 border-[#D8DCD8] pt-4">
                  <h3 className="font-display font-[700] text-[16px] text-[#0F1623]">{p.title}</h3>
                  <p className="font-body text-[14px] text-[#5A6464] mt-2 leading-[1.6]">{p.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="bg-[#F0F2F0] py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Standards Compliance</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Built to the standard.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="mt-10">
            <div className="overflow-x-auto rounded-lg border border-[#D8DCD8]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#0F1623]">
                    <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Standard</th>
                    <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Domain</th>
                    <th className="px-4 py-3 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {STANDARDS.map((s, i) => (
                    <tr key={s.code} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F4]'}>
                      <td className="px-4 py-3 font-mono text-[13px] text-[#0F1623]">{s.code}</td>
                      <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">{s.domain}</td>
                      <td className="px-4 py-3 font-body text-[13px] text-[#5A6464]">
                        {s.support === 'By Agreement' ? (
                          <span className="flex items-center gap-1 text-[#8A9494]"><Lock size={12} /> By Agreement</span>
                        ) : s.support}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Security */}
      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Security Architecture</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Security by design.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[600px] mt-4 leading-[1.7]">
              Every Uraan AI system is designed with security as a foundational requirement — not a feature. End-to-end encryption, role-based access control, air-gap deployment capability, and full audit logging are built into every layer of the platform.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3} className="mt-8"><Button href="/contact">Get in Touch</Button></ScrollReveal>
        </div>
      </section>
    </main>
  )
}

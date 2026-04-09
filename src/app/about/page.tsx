import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = { title: 'About', description: 'Uraan AI is a vertically integrated defense and intelligence technology company founded in Pakistan.' }

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Company</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">Building sovereign<br />defense technology.</h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal variant="slideRight">
            <SectionLabel className="block mb-4">Mission & Vision</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Why Uraan AI exists.</h2>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              Uraan AI was founded with a singular thesis: South Asia and the broader emerging-market world deserves sovereign defense technology that does not depend on Western export licenses or foreign government approval. We build every layer of the stack — hardware, firmware, software, and AI — entirely in-house, in Pakistan. No dependencies. No restrictions. No compromises.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="slideLeft">
            <SectionLabel className="block mb-4">Founding Thesis</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Why now. Why Pakistan.</h2>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              Defense sovereignty is no longer a political talking point — it is an operational requirement. Governments across South Asia, the Middle East, and Southeast Asia are actively seeking indigenous alternatives to Western defense technology systems. Pakistan, with its deep defense engineering talent pool and strategic positioning, is the natural home for this company.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Team Capabilities */}
      <section className="bg-[#F0F2F0] py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">The Team</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Collective capability.<br />Singular focus.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[600px] mt-4 leading-[1.7]">
              The Uraan AI team brings together decades of collective experience across defense systems engineering, AI research, hardware manufacturing, and operational deployment. Our team has previously designed and built systems across C4ISR, unmanned aerial vehicles, encrypted communications, and geospatial intelligence — for defense, intelligence, and government clients.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              { label: 'Collective R&D experience spanning defense systems, AI, and hardware design' },
              { label: 'Previous work on C4ISR, UAV, ISR, and battle management systems' },
              { label: 'Academic and research backgrounds in geospatial intelligence, autonomy, and data fusion' },
              { label: 'Industry experience across defense, intelligence, and government technology sectors' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <p className="font-body text-[14px] text-[#5A6464] leading-[1.6] border-t-2 border-[#D8DCD8] pt-4">{item.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-[120px]">
        <div className="max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display font-[800] text-[clamp(32px,4vw,48px)] text-[#0F1623] tracking-[-0.025em]">Partner with us.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">Interested in working with Uraan AI? Get in touch.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="mt-8">
            <Button href="/contact/partnership">Partner with us</Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}

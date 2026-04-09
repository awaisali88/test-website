import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

export const metadata: Metadata = { title: 'Careers', description: 'Build what matters. Join Uraan AI.' }

export default function CareersPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Careers</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">Build what matters.</h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal variant="slideRight">
            <SectionLabel className="block mb-4">Why Uraan AI</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Work on systems that matter.</h2>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              At Uraan AI, you will work on defense and intelligence systems that are deployed in the real world — not prototypes, not demos, not vaporware. Every system you build will be used by operators making critical decisions in high-stakes environments.
            </p>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              We build everything in-house — hardware, software, AI — which means you will work across the full stack, not in a silo. If you want to build the kind of technology that changes how countries defend themselves, this is the place.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="slideLeft">
            <SectionLabel className="block mb-4">Who We Look For</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Builders. Researchers. Engineers.</h2>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              We look for people who are deeply technical, operationally minded, and motivated by building systems that work in the hardest environments. We value research rigour, engineering discipline, and the ability to ship working systems — not just papers or prototypes.
            </p>
            <div className="mt-8 bg-[#F0F2F0] rounded-lg p-6">
              <p className="font-display font-[700] text-[16px] text-[#0F1623]">How to apply</p>
              <p className="font-body text-[14px] text-[#5A6464] mt-2 leading-[1.6]">
                Send your CV and a brief note on what you want to build to:
              </p>
              <p className="font-mono text-[14px] text-[#0F1623] mt-2">careers@uraanai.com</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}

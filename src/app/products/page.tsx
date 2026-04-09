import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Uraan AI product portfolio — ENGAGE C4ISR platform and Hardware Systems. Everything built in-house.',
}

export default function ProductsPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal>
            <SectionLabel className="block mb-4">Product Portfolio</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">
              Everything in-house.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-body-lg text-[#5A6464] max-w-[560px] mt-4">
              Uraan AI builds every layer of the defense technology stack — from hardware and
              firmware to software and AI. Two product lines. One company. No dependencies.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ENGAGE Featured Block */}
      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <Card className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-8">
              <div>
                <SectionLabel className="block mb-4">Flagship Platform</SectionLabel>
                <h2 className="font-display font-[800] text-[clamp(32px,4vw,48px)] tracking-[-0.025em] text-[#0F1623]">
                  ENGAGE
                </h2>
                <p className="font-display font-[500] text-[16px] text-[#5A6464] mt-1">
                  Enhanced Network for Global Awareness and Guided Engagements
                </p>
                <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7] max-w-[520px]">
                  A self-contained, AI-powered C4ISR platform built for defense forces, border
                  agencies, and government operators. Complete command, control, intelligence, and UAV
                  mission management — from a single, unified interface.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {['C4ISR', 'UAV Command', 'Battle Management', 'AI Intelligence', 'GIS', 'IAMD'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="font-body text-[12px] font-medium text-[#0F1623] bg-[#F0F2F0] px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
                <div className="mt-8">
                  <Button href="/products/engage">Explore ENGAGE &rarr;</Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full aspect-square max-w-[320px] bg-[#0F1623] rounded-lg flex items-center justify-center">
                  <span className="font-display font-[800] text-[32px] tracking-[0.08em] text-[#E8EDF5]">
                    ENGAGE
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Hardware Systems Card */}
      <section className="bg-[#F0F2F0] py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <Card className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-8">
              <div>
                <SectionLabel className="block mb-4">Hardware Division</SectionLabel>
                <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
                  Hardware Systems
                </h2>
                <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7] max-w-[520px]">
                  Purpose-built ruggedized hardware — command terminals, tactical handhelds, UAV
                  airframes, communication systems, and sensor platforms. Standalone, integrated with
                  ENGAGE, or compatible with third-party systems.
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {[
                    'Command Terminals',
                    'Handhelds',
                    'UAV Hardware',
                    'Comms',
                    'Sensors',
                    'Custom Dev',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-[12px] font-medium text-[#0F1623] bg-[#F0F2F0] px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-8">
                  <Button href="/hardware">Explore Hardware &rarr;</Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full aspect-square max-w-[320px] bg-[#141D2E] rounded-lg flex items-center justify-center">
                  <span className="font-display font-[700] text-[20px] text-[#E8EDF5]">
                    Hardware
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-white py-[120px]">
        <div className="max-w-[840px] mx-auto px-6 text-center">
          <ScrollReveal>
            <SectionLabel className="block mb-6">Platform Philosophy</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              Why modular. Why in-house.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] mt-6 leading-[1.7]">
              Every Uraan AI product is designed to work independently or as part of a larger system.
              Clients activate only what they need. Hardware connects to software natively — or to
              third-party systems via standard protocols. Because we build everything in-house, we
              control the integration. There are no vendor dependencies, no licensing bottlenecks,
              and no compatibility surprises.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3} className="mt-8">
            <Button href="/contact/engage">Get in Touch</Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}

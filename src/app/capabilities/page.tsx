import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = { title: 'Capabilities', description: 'Uraan AI builds the full stack — hardware, firmware, software, platform, and AI. All in-house.' }

const CAPABILITIES = [
  { title: 'C4ISR Stack', body: 'Complete command, control, communications, computers, intelligence, surveillance, and reconnaissance — integrated into a single unified platform from the ground up.' },
  { title: 'UAV Division', body: 'Full unmanned aerial vehicle capability — from airframe design and manufacturing through to ground control stations and mission execution software.' },
  { title: 'Battle Management & C2', body: 'Operational command and battle management layer providing real-time situational awareness, ORBAT management, and multi-user collaborative operations.' },
  { title: 'Intelligence & Analysis', body: 'AI-powered intelligence layer covering threat analysis, pattern-of-life detection, natural language query, and document intelligence across all platform data.' },
  { title: 'Hardware Manufacturing', body: 'In-house design and manufacturing of ruggedized command terminals, handheld devices, communication hardware, and UAV airframes.' },
]

const STACK_LAYERS = ['AI Intelligence', 'Mission Platform', 'Software & Firmware', 'Communication', 'Hardware']

export default function CapabilitiesPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">What We Build</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">Full-stack.<br />Vertically integrated.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-body-lg text-[#5A6464] max-w-[560px] mt-4">Hardware, firmware, software, platform, and AI — every layer built in-house by a single team.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <div className="space-y-12">
            {CAPABILITIES.map((cap, i) => (
              <ScrollReveal key={cap.title} delay={i * 0.05}>
                <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 py-8 border-b border-[#D8DCD8]">
                  <h3 className="font-display font-[700] text-[20px] text-[#0F1623]">{cap.title}</h3>
                  <p className="font-body text-[16px] text-[#5A6464] leading-[1.7]">{cap.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Integration Visual */}
      <section className="bg-[#F0F2F0] py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal variant="slideRight">
              <SectionLabel className="block mb-4">Vertical Integration</SectionLabel>
              <h2 className="font-display font-[700] text-h2 text-[#0F1623]">Why in-house matters.</h2>
              <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
                When every layer of the stack is built by one team, integration is seamless, iteration is fast, and there are zero vendor dependencies. This is the Uraan AI advantage — complete control from the hardware up to the AI intelligence layer.
              </p>
            </ScrollReveal>
            <ScrollReveal variant="slideLeft">
              <div className="space-y-3">
                {STACK_LAYERS.map((layer, i) => (
                  <div key={layer} className="bg-white border border-[#D8DCD8] rounded-md p-4 px-6">
                    <span className="font-body text-[12px] text-[#8A9494]">Layer {STACK_LAYERS.length - i}</span>
                    <p className="font-display font-[700] text-[16px] text-[#0F1623] mt-1">{layer}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-[120px]">
        <div className="max-w-[640px] mx-auto px-6 text-center">
          <ScrollReveal><h2 className="font-display font-[800] text-[clamp(32px,4vw,48px)] text-[#0F1623]">See what we have built.</h2></ScrollReveal>
          <ScrollReveal delay={0.1} className="mt-8"><Button href="/products">Explore Our Products</Button></ScrollReveal>
        </div>
      </section>
    </main>
  )
}

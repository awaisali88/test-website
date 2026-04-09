'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const CATEGORIES = [
  { num: '01', title: 'Command & Control Terminals', body: 'Ruggedized command stations designed for operational headquarters and field command posts. Built to military environmental specifications — shock, vibration, dust, and temperature resistant.', capabilities: ['Full ENGAGE platform terminal', 'Multi-display command interface support', 'Encrypted network connectivity', 'Uninterruptible power configuration'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '02', title: 'Customised Handheld Devices', body: 'Purpose-built ruggedized handhelds designed to run specific ENGAGE modules in the field. Each device is configured for the operator role it serves — UAV operator, intelligence analyst, field commander.', capabilities: ['Role-specific ENGAGE module configuration', 'Sunlight-readable display', 'Glove-compatible touch interface', 'GPS, compass, and barometric sensor integration'], modes: 'Full-Stack (primary) \u00B7 Third-Party' },
  { num: '03', title: 'Communication Hardware', body: 'Encrypted datalinks, tactical radios, and team communication hardware for contested and congested electromagnetic environments. Designed to maintain command connectivity when commercial networks fail.', capabilities: ['Encrypted point-to-point datalinks', 'Tactical radio systems', 'UAV-to-GCS communication hardware', 'Mesh network nodes for distributed operations'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '04', title: 'UAV Hardware', body: 'Complete unmanned aerial vehicle hardware — from airframes and propulsion systems to payload integration and ground control stations. Designed from the airframe up for mission-specific deployment.', capabilities: ['Fixed-wing, rotary, and VTOL airframe designs', 'Mission-specific payload integration', 'Ruggedized ground control stations', 'Encrypted UAV-to-GCS datalinks'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '05', title: 'Sensor & Surveillance Systems', body: 'EO/IR payloads, gimbal systems, and ground-based sensor platforms for persistent surveillance and intelligence collection across any terrain or operational environment.', capabilities: ['Electro-optical and infrared camera systems', 'Stabilised gimbal platforms', 'Ground-based perimeter sensor arrays', 'Real-time video processing and transmission'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '06', title: 'Custom Hardware Development', body: 'If your mission requires hardware that does not exist yet — Uraan AI will design and build it. From initial concept through to field-deployable prototype, we handle the full hardware development lifecycle in-house.', capabilities: ['Mission requirements → hardware specification', 'Prototype design and fabrication', 'Environmental and operational testing', 'Production and delivery'], modes: 'Any configuration — built to requirement' },
]

export function ProductCategories() {
  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal>
          <SectionLabel className="block mb-4">Hardware Categories</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
            Built for the field.<br />Designed to last.
          </h2>
        </ScrollReveal>

        <div className="mt-12 space-y-0">
          {CATEGORIES.map((cat, i) => (
            <ScrollReveal key={cat.num} variant={i % 2 === 0 ? 'slideRight' : 'slideLeft'}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 py-16 border-b border-[#D8DCD8] ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
                <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                  <span className="font-body text-[11px] font-medium uppercase text-[#8A9494] tracking-[0.12em]">{cat.num}</span>
                  <h3 className="font-display font-[700] text-[28px] text-[#0F1623] mt-2 tracking-[-0.015em]">{cat.title}</h3>
                  <p className="font-body text-[15px] text-[#5A6464] mt-3 max-w-[420px] leading-[1.7]">{cat.body}</p>
                  <ul className="mt-4 space-y-1.5">
                    {cat.capabilities.map((c) => (
                      <li key={c} className="font-body text-[13px] text-[#5A6464]">&middot; {c}</li>
                    ))}
                  </ul>
                  <p className="font-body text-[12px] text-[#8A9494] mt-4">{cat.modes}</p>
                </div>
                <div className={`flex items-center justify-center ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="w-full aspect-[4/3] max-w-[380px] bg-[#141D2E] rounded-lg" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

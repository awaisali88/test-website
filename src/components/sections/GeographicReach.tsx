'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { MapPin, Globe } from 'lucide-react'

const REGIONS = [
  {
    icon: MapPin,
    title: 'Pakistan & South Asia',
    desc: 'Our founding market and primary operations base',
  },
  {
    icon: MapPin,
    title: 'Middle East',
    desc: 'Active expansion market — aligned defense technology needs',
  },
  {
    icon: MapPin,
    title: 'Southeast Asia',
    desc: 'Philippines, Indonesia, Bangladesh and neighboring nations',
  },
  {
    icon: Globe,
    title: 'Global',
    desc: 'Uraan AI products are available for deployment anywhere in the world',
  },
]

export function GeographicReach() {
  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-20">
          {/* Text */}
          <div>
            <ScrollReveal variant="slideRight">
              <SectionLabel className="block mb-4">Where We Operate</SectionLabel>
              <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
                Built in Pakistan.
                <br />
                Deployed worldwide.
              </h2>
              <p className="font-body text-[16px] text-[#5A6464] max-w-[520px] mt-6 leading-[1.7]">
                Uraan AI was founded in Pakistan with a singular thesis: South Asia and the broader
                emerging-market world deserves sovereign defense technology that does not depend on
                Western export licenses or foreign government approval. Our products are built here —
                and available everywhere.
              </p>

              <div className="mt-8 space-y-6">
                {REGIONS.map((region) => (
                  <div key={region.title} className="flex gap-3">
                    <region.icon size={18} className="text-[#0F1623] mt-[2px] shrink-0" />
                    <div>
                      <p className="font-body text-[14px] font-medium text-[#0F1623]">
                        {region.title}
                      </p>
                      <p className="font-body text-[13px] text-[#5A6464]">{region.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-l-[3px] border-[#00E87F] pl-[14px]">
                <p className="font-body text-[13px] font-medium text-[#0F1623]">
                  Our technology carries no export license restrictions from any foreign government.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* World Map Placeholder */}
          <ScrollReveal variant="fadeIn" className="flex items-center justify-center">
            <div className="w-full aspect-[4/3] relative">
              <svg viewBox="0 0 800 500" className="w-full h-full" fill="none">
                {/* Simplified world map outlines */}
                {/* Americas */}
                <path
                  d="M120 120 L160 100 L180 130 L200 110 L220 140 L210 180 L230 210 L220 250 L200 280 L180 320 L160 350 L140 380 L120 360 L100 320 L110 280 L90 240 L100 200 L110 160 Z"
                  fill="rgba(15,22,35,0.04)"
                  stroke="rgba(15,22,35,0.08)"
                  strokeWidth="0.5"
                />
                {/* Europe */}
                <path
                  d="M350 80 L380 70 L410 80 L430 90 L440 110 L420 130 L400 140 L380 130 L360 120 L350 100 Z"
                  fill="rgba(15,22,35,0.04)"
                  stroke="rgba(15,22,35,0.08)"
                  strokeWidth="0.5"
                />
                {/* Africa */}
                <path
                  d="M370 160 L400 150 L430 160 L440 200 L450 250 L440 300 L420 340 L400 360 L380 340 L360 300 L355 250 L360 200 Z"
                  fill="rgba(15,22,35,0.04)"
                  stroke="rgba(15,22,35,0.08)"
                  strokeWidth="0.5"
                />
                {/* South Asia — highlighted */}
                <path
                  d="M530 140 L560 130 L580 145 L590 170 L580 200 L560 220 L540 210 L520 190 L520 160 Z"
                  fill="rgba(200,216,232,0.5)"
                  stroke="rgba(200,216,232,0.8)"
                  strokeWidth="1"
                />
                {/* Middle East — highlighted */}
                <path
                  d="M460 120 L490 110 L520 120 L530 145 L520 160 L500 170 L480 160 L460 145 Z"
                  fill="rgba(200,216,232,0.35)"
                  stroke="rgba(200,216,232,0.6)"
                  strokeWidth="1"
                />
                {/* Southeast Asia — highlighted */}
                <path
                  d="M600 190 L630 180 L660 195 L680 220 L670 250 L650 260 L620 250 L600 230 L595 210 Z"
                  fill="rgba(200,216,232,0.25)"
                  stroke="rgba(200,216,232,0.5)"
                  strokeWidth="1"
                />
                {/* East Asia */}
                <path
                  d="M600 80 L640 70 L670 85 L690 110 L680 140 L660 160 L630 155 L610 140 L600 120 L590 100 Z"
                  fill="rgba(15,22,35,0.04)"
                  stroke="rgba(15,22,35,0.08)"
                  strokeWidth="0.5"
                />
                {/* Australia */}
                <path
                  d="M640 320 L680 310 L720 320 L740 350 L730 380 L700 390 L670 380 L650 360 L640 340 Z"
                  fill="rgba(15,22,35,0.04)"
                  stroke="rgba(15,22,35,0.08)"
                  strokeWidth="0.5"
                />
                {/* Russia/Central Asia */}
                <path
                  d="M400 40 L500 30 L600 40 L650 55 L680 70 L600 80 L500 75 L440 70 L400 60 Z"
                  fill="rgba(15,22,35,0.04)"
                  stroke="rgba(15,22,35,0.08)"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

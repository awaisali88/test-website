import { Hero } from '@/components/sections/Hero'
import { MissionStatement } from '@/components/sections/MissionStatement'
import { WhatWeBuild } from '@/components/sections/WhatWeBuild'
import { WhoWeServe } from '@/components/sections/WhoWeServe'
import { GeographicReach } from '@/components/sections/GeographicReach'
import { ResearchCallout } from '@/components/sections/ResearchCallout'
import { CompanyStats } from '@/components/sections/CompanyStats'
import { CTABlock } from '@/components/sections/CTABlock'

export default function Home() {
  return (
    <main>
      <Hero />
      <MissionStatement />
      <WhatWeBuild />
      <WhoWeServe />
      <GeographicReach />
      <ResearchCallout />
      <CompanyStats />
      <CTABlock
        label="Get Started"
        headline="Ready to talk?"
        body="Whether you represent a defense organisation, a government body, a private enterprise, or an investment firm — we would like to hear from you."
        primaryText="Get in Touch"
        primaryHref="/contact"
        secondaryText="Explore our products →"
        secondaryHref="/products"
      />
    </main>
  )
}

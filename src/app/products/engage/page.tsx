import { Metadata } from 'next'
import { EngageHero } from '@/components/sections/engage/EngageHero'
import { WhatEngageDoes } from '@/components/sections/engage/WhatEngageDoes'
import { ModuleBreakdown } from '@/components/sections/engage/ModuleBreakdown'
import { CommandArchitecture } from '@/components/sections/engage/CommandArchitecture'
import { MissionWorkflows } from '@/components/sections/engage/MissionWorkflows'
import { AILayer } from '@/components/sections/engage/AILayer'
import { Standards } from '@/components/sections/engage/Standards'
import { UserRoles } from '@/components/sections/engage/UserRoles'
import { Differentiators } from '@/components/sections/engage/Differentiators'
import { CTABlock } from '@/components/sections/CTABlock'

export const metadata: Metadata = {
  title: 'ENGAGE Platform',
  description:
    "ENGAGE is Uraan AI's flagship C4ISR platform — complete command, control, intelligence, and UAV mission management in a single unified interface. Available globally.",
  openGraph: {
    title: 'ENGAGE — C4ISR Platform | Uraan AI',
    description:
      'Full-stack C4ISR, UAV command, battle visualization, and AI intelligence in one platform.',
    url: 'https://uraanai.com/products/engage',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
  },
}

export default function EngagePage() {
  return (
    <main>
      <EngageHero />
      <WhatEngageDoes />
      <ModuleBreakdown />
      <CommandArchitecture />
      <MissionWorkflows />
      <AILayer />
      <Standards />
      <UserRoles />
      <Differentiators />
      <CTABlock
        dark
        label="Access ENGAGE"
        headline="ENGAGE is available by invitation only."
        body="Access to the ENGAGE platform is granted following a direct conversation and approval process. Reach out to begin."
        primaryText="Get in Touch"
        primaryHref="/contact/engage"
        secondaryText="\u2190 Back to Products"
        secondaryHref="/products"
      />
    </main>
  )
}

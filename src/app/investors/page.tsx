import { Metadata } from 'next'
import { InvestorsHero } from '@/components/sections/investors/InvestorsHero'
import { MarketOpportunity } from '@/components/sections/investors/MarketOpportunity'
import { WhatWereBuilding } from '@/components/sections/investors/WhatWereBuilding'
import { TheMoat } from '@/components/sections/investors/TheMoat'
import { ComparableOutcomes } from '@/components/sections/investors/ComparableOutcomes'
import { ContactIR } from '@/components/sections/investors/ContactIR'

export const metadata: Metadata = {
  title: 'Investors',
  description: "Uraan AI is South Asia's first sovereign defense technology company — building the full-stack C4ISR and UAV platform for a market underserved by Western vendors.",
  robots: { index: false, follow: false },
}

export default function InvestorsPage() {
  return (
    <main>
      <InvestorsHero />
      <MarketOpportunity />
      <WhatWereBuilding />
      <TheMoat />
      <ComparableOutcomes />
      <ContactIR />
    </main>
  )
}

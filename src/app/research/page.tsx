import { Metadata } from 'next'
import { ResearchHero } from '@/components/sections/research/ResearchHero'
import { ResearchPhilosophy } from '@/components/sections/research/ResearchPhilosophy'
import { ResearchAreas } from '@/components/sections/research/ResearchAreas'
import { ResearchToProduct } from '@/components/sections/research/ResearchToProduct'
import { Methodology } from '@/components/sections/research/Methodology'
import { CTABlock } from '@/components/sections/CTABlock'

export const metadata: Metadata = {
  title: 'Research Center',
  description: 'Uraan AI is a research-driven defense technology company. Every product capability is backed by documented research across eight domains.',
}

export default function ResearchPage() {
  return (
    <main>
      <ResearchHero />
      <ResearchPhilosophy />
      <ResearchAreas />
      <ResearchToProduct />
      <Methodology />
      <CTABlock
        dark
        label="Research Partnerships"
        headline="Interested in what we are researching?"
        body="We engage with select academic institutions, government research bodies, and industry partners whose work aligns with our research agenda. If that is you — get in touch."
        primaryText="Get in Touch"
        primaryHref="/contact"
        secondaryText="Explore our products →"
        secondaryHref="/products"
      />
    </main>
  )
}

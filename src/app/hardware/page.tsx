import { Metadata } from 'next'
import { HardwareHero } from '@/components/sections/hardware/HardwareHero'
import { OperatingModes } from '@/components/sections/hardware/OperatingModes'
import { ProductCategories } from '@/components/sections/hardware/ProductCategories'
import { Interoperability } from '@/components/sections/hardware/Interoperability'
import { CustomDevelopment } from '@/components/sections/hardware/CustomDevelopment'
import { WhyHardwareMatters } from '@/components/sections/hardware/WhyHardwareMatters'
import { CTABlock } from '@/components/sections/CTABlock'

export const metadata: Metadata = {
  title: 'Hardware Systems',
  description:
    'Uraan AI designs and manufactures ruggedized defense hardware — command terminals, tactical handhelds, UAV systems, and communication equipment. Standalone, full-stack, or third-party integrated. Available globally.',
}

export default function HardwarePage() {
  return (
    <main>
      <HardwareHero />
      <OperatingModes />
      <ProductCategories />
      <Interoperability />
      <CustomDevelopment />
      <WhyHardwareMatters />
      <CTABlock
        label="Hardware Inquiry"
        headline="Tell us what your mission requires."
        body="Whether you need an off-the-shelf hardware category or a completely custom-designed system — reach out and we will tell you what is possible."
        primaryText="Discuss Hardware Requirements"
        primaryHref="/contact/engage"
        secondaryText="Explore our software platform →"
        secondaryHref="/products/engage"
      />
    </main>
  )
}

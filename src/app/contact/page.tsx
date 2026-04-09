import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import Link from 'next/link'
import { Shield, Building2, Users, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Uraan AI — ENGAGE inquiries, government procurement, partnerships, or investor relations.',
}

const INQUIRY_TYPES: { icon: LucideIcon; title: string; desc: string; href: string }[] = [
  { icon: Shield, title: 'ENGAGE Platform', desc: 'Inquiries about the ENGAGE C4ISR platform, demos, and deployment.', href: '/contact/engage' },
  { icon: Building2, title: 'Government & Procurement', desc: 'Government bodies, procurement offices, and institutional inquiries.', href: '/contact/government' },
  { icon: Users, title: 'Partnership', desc: 'Technology partnerships, integration partners, and strategic collaborations.', href: '/contact/partnership' },
  { icon: TrendingUp, title: 'Investor Relations', desc: 'Qualified investors interested in Uraan AI and the defense technology opportunity.', href: '/contact/investor' },
]

export default function ContactPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <ScrollReveal><SectionLabel className="block mb-4">Contact</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">How can we help?</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-body-lg text-[#5A6464] max-w-[480px] mt-4">Select the inquiry type that best matches your needs.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-[120px]">
        <div className="max-w-content mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INQUIRY_TYPES.map((type) => {
              const Icon = type.icon
              return (
                <Link key={type.href} href={type.href} className="block bg-white border border-[#D8DCD8] rounded-lg p-8 hover:shadow-light-md hover:-translate-y-1 transition-all duration-200 group">
                  <Icon size={28} className="text-[#0F1623]" />
                  <h2 className="font-display font-[700] text-[20px] text-[#0F1623] mt-4">{type.title}</h2>
                  <p className="font-body text-[14px] text-[#5A6464] mt-2 leading-[1.6]">{type.desc}</p>
                  <span className="font-body text-[13px] font-medium text-[#5A6464] group-hover:text-[#0F1623] mt-4 block transition-colors">&rarr;</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactForm } from '@/components/ui/ContactForm'

export const metadata: Metadata = { title: 'Investor Inquiry | Contact' }

export default function ContactInvestorPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-[640px] mx-auto px-6">
          <ScrollReveal><SectionLabel className="block mb-4">Investor Relations</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}><h1 className="font-display font-[800] text-h1 text-[#0F1623]">Investor Inquiry</h1></ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">For qualified investors interested in the sovereign defense technology opportunity.</p>
          </ScrollReveal>
        </div>
      </section>
      <section className="bg-white py-[80px]">
        <div className="max-w-[640px] mx-auto px-6">
          <ContactForm type="investor" fields={[
            { name: 'name', label: 'Full Name', placeholder: 'Your name', required: true },
            { name: 'fund', label: 'Fund or Firm', placeholder: 'Organisation name', required: true },
            { name: 'role', label: 'Role', placeholder: 'Partner, Principal, etc.', required: true },
            { name: 'focus', label: 'Investment Focus', placeholder: 'Defense tech, deep tech, etc.' },
            { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Brief context on your thesis', required: true },
          ]} />
        </div>
      </section>
    </main>
  )
}

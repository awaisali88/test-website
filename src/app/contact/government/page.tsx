import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactForm } from '@/components/ui/ContactForm'

export const metadata: Metadata = { title: 'Government Inquiry | Contact' }

export default function ContactGovernmentPage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-[640px] mx-auto px-6">
          <ScrollReveal><SectionLabel className="block mb-4">Government & Procurement</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}><h1 className="font-display font-[800] text-h1 text-[#0F1623]">Government Inquiry</h1></ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">For government bodies, procurement offices, and institutional inquiries.</p>
          </ScrollReveal>
        </div>
      </section>
      <section className="bg-white py-[80px]">
        <div className="max-w-[640px] mx-auto px-6">
          <ContactForm type="government" fields={[
            { name: 'name', label: 'Full Name', placeholder: 'Your name', required: true },
            { name: 'organization', label: 'Government Body / Agency', placeholder: 'Organisation', required: true },
            { name: 'role', label: 'Role / Title', placeholder: 'Your role', required: true },
            { name: 'country', label: 'Country', placeholder: 'Country', required: true },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.gov', required: true },
            { name: 'message', label: 'Inquiry Details', type: 'textarea', placeholder: 'Describe your requirements', required: true },
          ]} />
        </div>
      </section>
    </main>
  )
}

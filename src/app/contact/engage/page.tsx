import { Metadata } from 'next'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ContactForm } from '@/components/ui/ContactForm'

export const metadata: Metadata = { title: 'ENGAGE Inquiry | Contact' }

export default function ContactEngagePage() {
  return (
    <main>
      <section className="bg-[#F0F2F0] pt-40 pb-20">
        <div className="max-w-[640px] mx-auto px-6">
          <ScrollReveal><SectionLabel className="block mb-4">ENGAGE Inquiry</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display font-[800] text-h1 text-[#0F1623]">ENGAGE Platform</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              Interested in the ENGAGE C4ISR platform? Tell us about your requirements and we will arrange a conversation.
            </p>
          </ScrollReveal>
        </div>
      </section>
      <section className="bg-white py-[80px]">
        <div className="max-w-[640px] mx-auto px-6">
          <ContactForm type="engage" fields={[
            { name: 'name', label: 'Full Name', placeholder: 'Your name', required: true },
            { name: 'organization', label: 'Organisation', placeholder: 'Organisation name', required: true },
            { name: 'role', label: 'Role', placeholder: 'Your role', required: true },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com', required: true },
            { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Tell us about your requirements', required: true },
          ]} />
        </div>
      </section>
    </main>
  )
}

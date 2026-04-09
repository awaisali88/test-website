'use client'

import { useState } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function ContactIR() {
  const [form, setForm] = useState({ name: '', fund: '', role: '', focus: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'investor', ...form }),
      })
      if (res.ok) setSubmitted(true)
    } catch { /* handled by UI */ }
    setLoading(false)
  }

  const inputClass = 'w-full bg-white/[0.06] border border-white/[0.15] rounded-md px-4 py-3 text-white font-body text-[14px] placeholder:text-white/30 focus:border-[#C8D8E8] focus:bg-white/[0.08] focus:outline-none transition-colors'

  return (
    <section className="bg-[#0F1623] py-[120px]">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <ScrollReveal>
          <SectionLabel light className="block mb-6">Investor Relations</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[800] text-[clamp(32px,4vw,48px)] text-white tracking-[-0.025em]">Request an introduction.</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-white/[0.65] max-w-[560px] mx-auto mt-4 leading-[1.7]">
            We engage selectively with investors whose thesis aligns with sovereign defense technology, deep tech infrastructure, and emerging market platform businesses. If that is you, we would like to talk.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="mt-10">
          {submitted ? (
            <p className="font-body text-[16px] text-[#C8D8E8]">Your message has been received. We will be in touch.</p>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-[480px] mx-auto space-y-4 text-left">
              <div>
                <label className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 block mb-1.5">Full Name *</label>
                <input type="text" required placeholder="Your name" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 block mb-1.5">Fund or Firm *</label>
                <input type="text" required placeholder="Organisation name" className={inputClass} value={form.fund} onChange={(e) => setForm({ ...form, fund: e.target.value })} />
              </div>
              <div>
                <label className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 block mb-1.5">Role *</label>
                <input type="text" required placeholder="Partner, Principal, etc." className={inputClass} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
              </div>
              <div>
                <label className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 block mb-1.5">Investment Focus</label>
                <input type="text" placeholder="Defense tech, deep tech, etc." className={inputClass} value={form.focus} onChange={(e) => setForm({ ...form, focus: e.target.value })} />
              </div>
              <div>
                <label className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 block mb-1.5">Message *</label>
                <textarea required rows={4} placeholder="Brief context on your thesis or why you're reaching out" className={inputClass} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-[#C8D8E8] text-[#0F1623] font-body font-medium text-[14px] py-[14px] rounded-md hover:bg-[#D8E6F2] transition-colors disabled:opacity-50">
                {loading ? 'Sending...' : 'Request an Introduction'}
              </button>
            </form>
          )}
        </ScrollReveal>

        <p className="font-body text-[11px] text-white/[0.35] italic mt-8 max-w-[480px] mx-auto">
          This form is for investor inquiries only. Information shared is kept strictly confidential and is not shared with any third party. No automated communications will be sent.
        </p>
      </div>
    </section>
  )
}

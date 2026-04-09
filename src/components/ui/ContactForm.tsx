'use client'

import { useState } from 'react'

interface Field {
  name: string
  label: string
  type?: 'text' | 'email' | 'textarea' | 'select'
  placeholder: string
  required?: boolean
  options?: string[]
}

interface ContactFormProps {
  type: string
  fields: Field[]
}

export function ContactForm({ type, fields }: ContactFormProps) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, ...values }),
      })
      if (res.ok) setSubmitted(true)
    } catch { /* handled by UI */ }
    setLoading(false)
  }

  if (submitted) {
    return (
      <div className="bg-[#F0F2F0] rounded-lg p-8 text-center">
        <p className="font-display font-[700] text-[20px] text-[#0F1623]">Thank you.</p>
        <p className="font-body text-[14px] text-[#5A6464] mt-2">Your inquiry has been received. We will be in touch shortly.</p>
      </div>
    )
  }

  const inputClass = 'w-full bg-white border border-[#D8DCD8] rounded-md px-4 py-3 font-body text-[14px] text-[#0F1623] placeholder:text-[#8A9494] focus:border-[#0F1623] focus:outline-none transition-colors'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          <label className="font-body text-[11px] font-medium uppercase tracking-[0.1em] text-[#8A9494] block mb-1.5">
            {field.label}{field.required && ' *'}
          </label>
          {field.type === 'textarea' ? (
            <textarea
              required={field.required}
              placeholder={field.placeholder}
              rows={4}
              className={inputClass}
              value={values[field.name] || ''}
              onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
            />
          ) : (
            <input
              type={field.type || 'text'}
              required={field.required}
              placeholder={field.placeholder}
              className={inputClass}
              value={values[field.name] || ''}
              onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
            />
          )}
        </div>
      ))}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#0F1623] text-[#F0F2F0] font-body font-medium text-[14px] py-[14px] rounded-md hover:bg-[#141D2E] transition-colors disabled:opacity-50"
      >
        {loading ? 'Sending...' : 'Submit Inquiry'}
      </button>
    </form>
  )
}

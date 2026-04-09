import { NextResponse } from 'next/server'

const EMAIL_MAP: Record<string, string> = {
  engage: process.env.CONTACT_EMAIL_ENGAGE || 'engage@uraanai.com',
  government: process.env.CONTACT_EMAIL_GOVT || 'procurement@uraanai.com',
  partnership: process.env.CONTACT_EMAIL_PARTNER || 'partnerships@uraanai.com',
  investor: process.env.CONTACT_EMAIL_INVESTOR || 'ir@uraanai.com',
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type, ...fields } = body

    if (!type || !EMAIL_MAP[type]) {
      return NextResponse.json({ error: 'Invalid inquiry type' }, { status: 400 })
    }

    // Validate required fields
    if (!fields.name || !fields.message) {
      return NextResponse.json(
        { error: 'Validation failed', fields: ['name', 'message'] },
        { status: 400 }
      )
    }

    // Send email via Resend if API key is configured
    const resendKey = process.env.RESEND_API_KEY
    if (resendKey) {
      const { Resend } = await import('resend')
      const resend = new Resend(resendKey)
      await resend.emails.send({
        from: 'Uraan AI Website <noreply@uraanai.com>',
        to: EMAIL_MAP[type],
        subject: `New ${type} inquiry from ${fields.name}`,
        text: Object.entries(fields)
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n'),
      })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface ContactEmailData {
  name: string
  email: string
  subject: string
  message: string
}

export async function sendContactEmail(data: ContactEmailData) {
  return resend.emails.send({
    from:    'ImpulseForge <onboarding@resend.dev>',
    to:      process.env.EMAIL_TO!,
    subject: `[ImpulseForge] ${data.subject} — from ${data.name}`,
    replyTo: data.email,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h2 style="color:#00ff88;border-bottom:2px solid #00ff88;padding-bottom:8px;">
          New Contact Form Submission
        </h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
        <p><strong>Subject:</strong> ${data.subject}</p>
        <hr>
        <p><strong>Message:</strong></p>
        <p style="background:#f5f5f5;padding:16px;border-radius:4px;line-height:1.6;">
          ${data.message.replace(/\n/g, '<br>')}
        </p>
      </div>
    `,
  })
}

export async function sendAutoReply(to: string, name: string) {
  return resend.emails.send({
    from:    'ImpulseForge <onboarding@resend.dev>',
    to,
    subject: 'Thank you for contacting ImpulseForge',
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h2 style="color:#00ff88;">Thank you, ${name}!</h2>
        <p>We have received your message and will respond within 48 hours.</p>
        <p style="color:#666;font-size:14px;">ImpulseForge — FPGA &amp; RFSoC DSP Consultancy<br>Nottingham, UK</p>
      </div>
    `,
  })
}

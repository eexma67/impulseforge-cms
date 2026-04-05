import { NextRequest } from 'next/server'
import { apiResponse, apiError } from '@/lib/utils'
import { sendContactEmail, sendAutoReply } from '@/lib/email'
import { z } from 'zod'

const schema = z.object({
  name:    z.string().min(2).max(100),
  email:   z.string().email(),
  subject: z.string().min(2).max(200),
  message: z.string().min(10).max(2000),
})

export async function POST(req: NextRequest) {
  try {
    const data = schema.parse(await req.json())
    await Promise.all([
      sendContactEmail(data),
      sendAutoReply(data.email, data.name),
    ])
    return apiResponse(null, 'Message sent successfully')
  } catch (err: unknown) {
    if (err instanceof z.ZodError) return apiError(err.errors[0].message, 422)
    console.error('Contact email error:', err)
    return apiError('Failed to send message', 500)
  }
}

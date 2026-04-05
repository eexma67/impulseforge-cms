import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { getSessionFromRequest, requireRole } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import User from '@/models/User'
import { z } from 'zod'

const createSchema = z.object({
  name:     z.string().min(2).max(100),
  email:    z.string().email(),
  password: z.string().min(8),
  role:     z.enum(['admin', 'editor', 'user']).default('user'),
})

export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)

  await connectDB()
  const users = await User.find().sort({ createdAt: -1 }).select('-password').lean()
  return apiResponse(users)
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)

  try {
    const body = createSchema.parse(await req.json())
    await connectDB()
    const exists = await User.findOne({ email: body.email })
    if (exists) return apiError('Email already registered', 409)
    const user = await User.create(body)
    return apiResponse(user, 'User created', 201)
  } catch (err: unknown) {
    if (err instanceof z.ZodError) return apiError(err.errors[0].message, 422)
    return apiError('Server error', 500)
  }
}

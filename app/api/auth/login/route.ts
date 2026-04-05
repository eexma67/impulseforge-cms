import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { signToken, buildAuthCookie } from '@/lib/auth'
import { apiError } from '@/lib/utils'
import User from '@/models/User'
import { z } from 'zod'

const schema = z.object({
  email:    z.string().email(),
  password: z.string().min(6),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, password } = schema.parse(body)

    await connectDB()
    const user = await User.findOne({ email, active: true }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return apiError('Invalid email or password', 401)
    }

    await User.findByIdAndUpdate(user._id, { lastLogin: new Date() })

    const token = await signToken({ userId: user._id.toString(), email: user.email, role: user.role })
    const cookie = buildAuthCookie(token)

    return Response.json(
      { success: true, message: 'Login successful', data: { role: user.role, name: user.name } },
      { status: 200, headers: { 'Set-Cookie': cookie } }
    )
  } catch (err: unknown) {
    if (err instanceof z.ZodError) return apiError(err.errors[0].message, 422)
    return apiError('Server error', 500)
  }
}

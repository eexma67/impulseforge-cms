import { NextRequest } from 'next/server'
import { getSessionFromRequest } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { apiError } from '@/lib/utils'
import User from '@/models/User'

export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!session) return apiError('Unauthorized', 401)

  await connectDB()
  const user = await User.findById(session.userId).select('-password')
  if (!user) return apiError('User not found', 404)

  return Response.json({ success: true, data: user })
}

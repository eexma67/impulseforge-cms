import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { getSessionFromRequest, requireRole } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import User from '@/models/User'

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)
  await connectDB()
  const user = await User.findById(params.id).select('-password')
  if (!user) return apiError('User not found', 404)
  return apiResponse(user)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)
  await connectDB()
  const body = await req.json()
  delete body.password // Password changes via dedicated endpoint
  const user = await User.findByIdAndUpdate(params.id, body, { new: true }).select('-password')
  if (!user) return apiError('User not found', 404)
  return apiResponse(user, 'User updated')
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)
  if (session!.userId === params.id) return apiError('Cannot delete yourself', 400)
  await connectDB()
  const user = await User.findByIdAndDelete(params.id)
  if (!user) return apiError('User not found', 404)
  return apiResponse(null, 'User deleted')
}

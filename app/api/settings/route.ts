import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { getSessionFromRequest, requireRole } from '@/lib/auth'
import { apiResponse, apiError } from '@/lib/utils'
import Setting from '@/models/Setting'

export async function GET() {
  await connectDB()
  const settings = await Setting.find().lean()
  const map: Record<string, unknown> = {}
  settings.forEach(s => { map[s.key] = s.value })
  return apiResponse(map)
}

export async function PUT(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)

  await connectDB()
  const body = await req.json()
  const ops  = Object.entries(body).map(([key, value]) =>
    Setting.findOneAndUpdate({ key }, { value }, { upsert: true, new: true })
  )
  await Promise.all(ops)
  return apiResponse(null, 'Settings saved')
}

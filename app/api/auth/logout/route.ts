import { buildClearCookie } from '@/lib/auth'

export async function POST() {
  return Response.json(
    { success: true, message: 'Logged out' },
    { headers: { 'Set-Cookie': buildClearCookie() } }
  )
}

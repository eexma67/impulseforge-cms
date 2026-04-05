/**
 * middleware.ts
 * Edge middleware — protects /admin routes and redirects unauthenticated users.
 * Runs on the edge (no Node.js APIs) so we use jose for JWT verification.
 */

import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const JWT_SECRET  = new TextEncoder().encode(process.env.JWT_SECRET!)
const COOKIE_NAME = process.env.COOKIE_NAME || 'if_session'

// Routes that require authentication
const PROTECTED_PREFIXES = ['/admin']

// API routes that require authentication
const PROTECTED_API = ['/api/posts', '/api/users', '/api/media', '/api/settings']

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const token = req.cookies.get(COOKIE_NAME)?.value

  // ── Admin page protection ───────────────────────────────────
  const isProtectedPage = PROTECTED_PREFIXES.some(p => pathname.startsWith(p))

  if (isProtectedPage) {
    if (!token) {
      const url = req.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('from', pathname)
      return NextResponse.redirect(url)
    }

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET)

      // Only admin and editor can access /admin
      if (!['admin', 'editor'].includes(payload.role as string)) {
        return NextResponse.redirect(new URL('/', req.url))
      }
    } catch {
      const url = req.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
  }

  // ── Protected API routes ────────────────────────────────────
  const isProtectedApi = PROTECTED_API.some(p => pathname.startsWith(p))

  if (isProtectedApi && req.method !== 'GET') {
    // GET requests are public (reading posts etc.)
    // Mutations (POST/PUT/DELETE) require auth
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    try {
      await jwtVerify(token, JWT_SECRET)
    } catch {
      return NextResponse.json({ success: false, message: 'Invalid session' }, { status: 401 })
    }
  }

  // ── Redirect logged-in users away from /login ───────────────
  if (pathname === '/login' && token) {
    try {
      await jwtVerify(token, JWT_SECRET)
      return NextResponse.redirect(new URL('/admin', req.url))
    } catch {
      /* expired/invalid — let them through to login */
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/posts/:path*', '/api/users/:path*',
            '/api/media/:path*', '/api/settings/:path*', '/login'],
}

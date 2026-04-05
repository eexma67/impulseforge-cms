/**
 * lib/auth.ts
 * JWT token creation, verification, and cookie management.
 */

import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!)
const COOKIE_NAME = process.env.COOKIE_NAME || 'if_session'
const EXPIRES_IN = '7d'

export interface JWTPayload {
  userId: string
  email: string
  role: 'admin' | 'editor' | 'user'
  iat?: number
  exp?: number
}

/** Create a signed JWT */
export async function signToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(JWT_SECRET)
}

/** Verify and decode a JWT string */
export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as unknown as JWTPayload
  } catch {
    return null
  }
}

/** Read the session cookie and return decoded payload (server components) */
export async function getSession(): Promise<JWTPayload | null> {
  const token = cookies().get(COOKIE_NAME)?.value
  if (!token) return null
  return verifyToken(token)
}

/** Extract and verify token from an API request */
export async function getSessionFromRequest(req: NextRequest): Promise<JWTPayload | null> {
  const token = req.cookies.get(COOKIE_NAME)?.value
  if (!token) return null
  return verifyToken(token)
}

/** Set the auth cookie (call from API route response) */
export function buildAuthCookie(token: string): string {
  const maxAge = 60 * 60 * 24 * 7 // 7 days in seconds
  const isProd  = process.env.NODE_ENV === 'production'
  return `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${isProd ? '; Secure' : ''}`
}

/** Clear the auth cookie */
export function buildClearCookie(): string {
  return `${COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0`
}

/** Role guard helper */
export function requireRole(session: JWTPayload | null, role: 'admin' | 'editor' | 'user') {
  if (!session) return false
  const hierarchy = { admin: 3, editor: 2, user: 1 }
  return hierarchy[session.role] >= hierarchy[role]
}

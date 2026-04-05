import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { getSessionFromRequest, requireRole } from '@/lib/auth'
import { apiResponse, apiError, slugify } from '@/lib/utils'
import Post from '@/models/Post'
import { z } from 'zod'

const schema = z.object({
  title:         z.string().min(1).max(200),
  content:       z.string().min(1),
  excerpt:       z.string().max(500).optional(),
  type:          z.enum(['blog', 'news', 'page']).default('blog'),
  status:        z.enum(['draft', 'published', 'archived']).default('draft'),
  category:      z.string().optional(),
  tags:          z.array(z.string()).default([]),
  featuredImage: z.string().optional(),
  seo:           z.object({
    metaTitle:       z.string().max(70).optional(),
    metaDescription: z.string().max(160).optional(),
    ogImage:         z.string().optional(),
  }).default({}),
})

// GET /api/posts — public listing (published only unless admin)
export async function GET(req: NextRequest) {
  await connectDB()
  const { searchParams } = new URL(req.url)
  const page  = Math.max(1, Number(searchParams.get('page')  || 1))
  const limit = Math.min(50, Number(searchParams.get('limit') || 10))
  const type   = searchParams.get('type')   || 'blog'
  const status = searchParams.get('status') || 'published'
  const search = searchParams.get('q') || ''

  const session = await getSessionFromRequest(req)
  const isAdmin = requireRole(session, 'editor')

  const query: Record<string, unknown> = { type }
  if (!isAdmin) query.status = 'published'
  else if (status !== 'all') query.status = status
  if (search) query.$text = { $search: search }

  const [posts, total] = await Promise.all([
    Post.find(query)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('author', 'name email avatar')
      .lean(),
    Post.countDocuments(query),
  ])

  return apiResponse({ posts, total, page, pages: Math.ceil(total / limit) })
}

// POST /api/posts — create
export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'editor')) return apiError('Forbidden', 403)

  try {
    const body  = await req.json()
    const data  = schema.parse(body)
    const slug  = slugify(data.title)
    await connectDB()

    const exists = await Post.findOne({ slug })
    const finalSlug = exists ? `${slug}-${Date.now()}` : slug

    const post = await Post.create({ ...data, slug: finalSlug, author: session!.userId })
    return apiResponse(post, 'Post created', 201)
  } catch (err: unknown) {
    if (err instanceof z.ZodError) return apiError(err.errors[0].message, 422)
    return apiError('Server error', 500)
  }
}

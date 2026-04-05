import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { getSessionFromRequest, requireRole } from '@/lib/auth'
import { apiResponse, apiError, slugify } from '@/lib/utils'
import Post from '@/models/Post'

// GET /api/posts/:id  or  /api/posts/:slug
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  await connectDB()
  const query = params.id.match(/^[a-f\d]{24}$/i)
    ? { _id: params.id }
    : { slug: params.id }

  const post = await Post.findOne(query).populate('author', 'name avatar bio').lean()
  if (!post) return apiError('Post not found', 404)

  // Increment views
  await Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } })
  return apiResponse(post)
}

// PUT /api/posts/:id — update
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'editor')) return apiError('Forbidden', 403)

  await connectDB()
  const body = await req.json()
  if (body.title) body.slug = slugify(body.title)

  const post = await Post.findByIdAndUpdate(params.id, body, { new: true, runValidators: true })
  if (!post) return apiError('Post not found', 404)
  return apiResponse(post, 'Post updated')
}

// DELETE /api/posts/:id
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'admin')) return apiError('Forbidden', 403)

  await connectDB()
  const post = await Post.findByIdAndDelete(params.id)
  if (!post) return apiError('Post not found', 404)
  return apiResponse(null, 'Post deleted')
}

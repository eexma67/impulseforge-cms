import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db'
import { getSessionFromRequest, requireRole } from '@/lib/auth'
import { apiResponse, apiError, formatBytes } from '@/lib/utils'
import Media from '@/models/Media'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'

const ALLOWED_TYPES = ['image/jpeg','image/png','image/webp','image/gif','application/pdf']
const MAX_SIZE = Number(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024

export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'editor')) return apiError('Forbidden', 403)

  await connectDB()
  const media = await Media.find()
    .sort({ createdAt: -1 })
    .populate('uploadedBy', 'name')
    .lean()
  return apiResponse(media)
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req)
  if (!requireRole(session, 'editor')) return apiError('Forbidden', 403)

  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    if (!file) return apiError('No file uploaded', 400)
    if (!ALLOWED_TYPES.includes(file.type)) return apiError('File type not allowed', 415)
    if (file.size > MAX_SIZE) return apiError(`File too large (max ${formatBytes(MAX_SIZE)})`, 413)

    const ext      = file.name.split('.').pop()
    const filename = `${uuidv4()}.${ext}`
    const dir      = join(process.cwd(), 'public', 'uploads')
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, filename), Buffer.from(await file.arrayBuffer()))

    await connectDB()
    const media = await Media.create({
      filename,
      originalName: file.name,
      mimeType:     file.type,
      size:         file.size,
      url:          `/uploads/${filename}`,
      uploadedBy:   session!.userId,
    })

    return apiResponse(media, 'File uploaded', 201)
  } catch {
    return apiError('Upload failed', 500)
  }
}

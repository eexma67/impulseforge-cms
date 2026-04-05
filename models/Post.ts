/**
 * models/Post.ts
 * Blog post schema with slug, categories, SEO fields, and publish workflow.
 */

import mongoose, { Schema, Document, Model } from 'mongoose'

export type PostStatus = 'draft' | 'published' | 'archived'
export type PostType   = 'blog' | 'news' | 'page'

export interface IPost extends Document {
  _id: string
  title: string
  slug: string
  excerpt: string
  content: string
  type: PostType
  status: PostStatus
  featuredImage?: string
  category?: string
  tags: string[]
  author: mongoose.Types.ObjectId
  seo: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: string
  }
  views: number
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
}

const PostSchema = new Schema<IPost>(
  {
    title:    { type: String, required: true, trim: true, maxlength: 200 },
    slug:     { type: String, required: true, unique: true, lowercase: true },
    excerpt:  { type: String, maxlength: 500 },
    content:  { type: String, required: true },
    type:     { type: String, enum: ['blog', 'news', 'page'], default: 'blog' },
    status:   { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    featuredImage: { type: String },
    category: { type: String },
    tags:     [{ type: String }],
    author:   { type: Schema.Types.ObjectId, ref: 'User', required: true },
    seo: {
      metaTitle:       { type: String, maxlength: 70 },
      metaDescription: { type: String, maxlength: 160 },
      ogImage:         { type: String },
    },
    views:       { type: Number, default: 0 },
    publishedAt: { type: Date },
  },
  { timestamps: true }
)

// Index for fast slug lookup and listing
PostSchema.index({ slug: 1 })
PostSchema.index({ status: 1, type: 1, publishedAt: -1 })
PostSchema.index({ tags: 1 })

// Auto-set publishedAt when status changes to published
PostSchema.pre('save', function (next) {
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date()
  }
  next()
})

const Post: Model<IPost> =
  mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema)

export default Post

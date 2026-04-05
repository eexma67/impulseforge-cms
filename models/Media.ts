/**
 * models/Media.ts
 * Tracks uploaded files — images, documents, etc.
 */

import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IMedia extends Document {
  _id: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  url: string
  alt?: string
  uploadedBy: mongoose.Types.ObjectId
  createdAt: Date
}

const MediaSchema = new Schema<IMedia>(
  {
    filename:     { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType:     { type: String, required: true },
    size:         { type: Number, required: true },
    url:          { type: String, required: true },
    alt:          { type: String },
    uploadedBy:   { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true, createdAt: true, updatedAt: false }
)

MediaSchema.index({ uploadedBy: 1, createdAt: -1 })

const Media: Model<IMedia> =
  mongoose.models.Media || mongoose.model<IMedia>('Media', MediaSchema)

export default Media

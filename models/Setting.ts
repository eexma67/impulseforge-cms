/**
 * models/Setting.ts
 * Key-value store for site-wide settings (site name, social links, etc.).
 */

import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ISetting extends Document {
  key: string
  value: string | object | boolean | number
  label: string
  group: string
}

const SettingSchema = new Schema<ISetting>(
  {
    key:   { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, required: true },
    label: { type: String, required: true },
    group: { type: String, default: 'general' },
  },
  { timestamps: true }
)

const Setting: Model<ISetting> =
  mongoose.models.Setting || mongoose.model<ISetting>('Setting', SettingSchema)

export default Setting

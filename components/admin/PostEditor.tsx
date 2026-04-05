'use client'
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import toast from "react-hot-toast"
import { Save, Eye, EyeOff } from "lucide-react"
import { slugify } from "@/lib/utils"

const schema = z.object({
  title:    z.string().min(1, "Title required"),
  excerpt:  z.string().max(500).optional(),
  content:  z.string().min(1, "Content required"),
  type:     z.enum(["blog","news","page"]),
  status:   z.enum(["draft","published","archived"]),
  category: z.string().optional(),
  tags:     z.string().optional(),
  metaTitle:       z.string().max(70).optional(),
  metaDescription: z.string().max(160).optional(),
})

type FormData = z.infer<typeof schema>

interface Props {
  post?: Partial<FormData & { _id: string }>
  onSaved?: () => void
}

export default function PostEditor({ post, onSaved }: Props) {
  const [preview, setPreview] = useState(false)
  const [saving,  setSaving]  = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: "blog", status: "draft",
      ...post,
      tags: Array.isArray(post?.tags) ? (post.tags as unknown as string[]).join(", ") : "",
    },
  })

  const content = watch("content")

  async function onSubmit(data: FormData) {
    setSaving(true)
    try {
      const payload = {
        ...data,
        slug: slugify(data.title),
        tags: data.tags ? data.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
        seo: { metaTitle: data.metaTitle, metaDescription: data.metaDescription },
      }
      const res = await fetch(post?._id ? `/api/posts/${post._id}` : "/api/posts", {
        method:  post?._id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.message)
      toast.success(post?._id ? "Post updated!" : "Post created!")
      onSaved?.()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex gap-3">
          <select {...register("status")} className="input w-auto">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
          <select {...register("type")} className="input w-auto">
            <option value="blog">Blog</option>
            <option value="news">News</option>
            <option value="page">Page</option>
          </select>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => setPreview(!preview)} className="btn-secondary">
            {preview ? <EyeOff size={14} /> : <Eye size={14} />}
            {preview ? "Edit" : "Preview"}
          </button>
          <button type="submit" disabled={saving} className="btn-primary">
            <Save size={14} />
            {saving ? "Saving..." : "Save Post"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="label">Title *</label>
            <input {...register("title")} className="input font-display text-lg" placeholder="Post title..." />
            {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="label">Excerpt</label>
            <textarea {...register("excerpt")} className="input" rows={2} placeholder="Short description shown in listings..." />
          </div>
          <div>
            <label className="label">Content * (Markdown supported)</label>
            {preview ? (
              <div className="card min-h-[400px] prose prose-invert max-w-none text-sm whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: content }} />
            ) : (
              <textarea {...register("content")} className="input font-mono text-sm min-h-[400px] resize-y"
                placeholder="Write your content here... Markdown is supported." />
            )}
            {errors.content && <p className="text-red-400 text-xs mt-1">{errors.content.message}</p>}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="card space-y-4">
            <h3 className="font-mono text-xs text-brand-green tracking-widest uppercase">Post Settings</h3>
            <div>
              <label className="label">Category</label>
              <input {...register("category")} className="input" placeholder="e.g. RFSoC" />
            </div>
            <div>
              <label className="label">Tags (comma-separated)</label>
              <input {...register("tags")} className="input" placeholder="FPGA, DSP, Xilinx" />
            </div>
          </div>
          <div className="card space-y-4">
            <h3 className="font-mono text-xs text-brand-green tracking-widest uppercase">SEO</h3>
            <div>
              <label className="label">Meta Title <span className="text-brand-dim">(max 70)</span></label>
              <input {...register("metaTitle")} className="input" />
            </div>
            <div>
              <label className="label">Meta Description <span className="text-brand-dim">(max 160)</span></label>
              <textarea {...register("metaDescription")} className="input" rows={3} />
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}

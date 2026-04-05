'use client'
import { useEffect, useState, useRef } from "react"
import AdminHeader from "@/components/admin/AdminHeader"
import { Upload, Trash2, Copy, Image as ImageIcon } from "lucide-react"
import { formatBytes, formatDate } from "@/lib/utils"
import toast from "react-hot-toast"

interface MediaFile { _id: string; originalName: string; url: string; size: number; mimeType: string; createdAt: string }

export default function MediaPage() {
  const [files, setFiles]       = useState<MediaFile[]>([])
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function load() {
    const res = await fetch("/api/media")
    const json = await res.json()
    setFiles(json.data || [])
  }

  useEffect(() => { load() }, [])

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append("file", file)
    try {
      const res  = await fetch("/api/media", { method: "POST", body: fd })
      const json = await res.json()
      if (!res.ok) throw new Error(json.message)
      toast.success("File uploaded!")
      load()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(`${window.location.origin}${url}`)
    toast.success("URL copied to clipboard")
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="Media Library" subtitle={`${files.length} files`} />
      <div className="p-6 space-y-6">
        {/* Upload zone */}
        <div
          className="border-2 border-dashed border-white/[0.06] hover:border-brand-green/30 transition-colors p-12 text-center cursor-pointer"
          onClick={() => inputRef.current?.click()}>
          <input ref={inputRef} type="file" className="hidden" accept="image/*,application/pdf" onChange={upload} />
          <Upload size={32} className="text-brand-dim mx-auto mb-4" />
          <p className="font-mono text-xs text-brand-dim tracking-widest uppercase">
            {uploading ? "Uploading..." : "Click to upload · Images & PDFs · Max 5MB"}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {files.map(f => (
            <div key={f._id} className="group card p-0 overflow-hidden">
              <div className="aspect-square bg-brand-dark flex items-center justify-center relative">
                {f.mimeType.startsWith("image/") ? (
                  <img src={f.url} alt={f.originalName} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={32} className="text-brand-dim" />
                )}
                <div className="absolute inset-0 bg-brand-dark/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button onClick={() => copyUrl(f.url)} className="p-2 text-brand-text hover:text-brand-green transition-colors">
                    <Copy size={14} />
                  </button>
                  <button className="p-2 text-brand-text hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="p-2">
                <p className="font-mono text-xs text-brand-dim truncate">{f.originalName}</p>
                <p className="font-mono text-xs text-brand-dim/50">{formatBytes(f.size)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

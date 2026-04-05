'use client'
import { useEffect, useState } from "react"
import Link from "next/link"
import AdminHeader from "@/components/admin/AdminHeader"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { formatDate } from "@/lib/utils"
import toast from "react-hot-toast"

interface Post { _id: string; title: string; status: string; createdAt: string }

export default function NewsPage() {
  const [posts, setPosts] = useState<Post[]>([])

  async function load() {
    const res = await fetch("/api/posts?type=news&limit=50&status=all")
    const json = await res.json()
    setPosts(json.data?.posts || [])
  }

  useEffect(() => { load() }, [])

  async function deletePost(id: string) {
    if (!confirm("Delete?")) return
    await fetch(`/api/posts/${id}`, { method: "DELETE" })
    toast.success("Deleted"); load()
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="News" subtitle="Company news & updates" />
      <div className="p-6">
        <div className="flex justify-end mb-6">
          <Link href="/admin/news/new" className="btn-primary"><Plus size={14} />New News Item</Link>
        </div>
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Title","Status","Date","Actions"].map(h => (
                  <th key={h} className="text-left font-mono text-xs text-brand-dim tracking-widest uppercase px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map(p => (
                <tr key={p._id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-medium text-white">{p.title}</td>
                  <td className="px-4 py-3"><span className={`font-mono text-xs ${p.status === "published" ? "text-brand-green" : "text-brand-dim"}`}>{p.status}</span></td>
                  <td className="px-4 py-3 text-brand-dim text-xs">{formatDate(p.createdAt)}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <Link href={`/admin/posts/${p._id}`} className="p-1.5 text-brand-dim hover:text-brand-text"><Pencil size={13} /></Link>
                    <button onClick={() => deletePost(p._id)} className="p-1.5 text-brand-dim hover:text-red-400"><Trash2 size={13} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

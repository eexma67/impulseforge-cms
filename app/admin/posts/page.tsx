'use client'
import { useEffect, useState } from "react"
import Link from "next/link"
import AdminHeader from "@/components/admin/AdminHeader"
import { Trash2, Pencil, Plus, RefreshCw } from "lucide-react"
import { formatDate } from "@/lib/utils"
import toast from "react-hot-toast"

interface Post { _id: string; title: string; status: string; type: string; views: number; createdAt: string; author?: { name: string } }

export default function PostsPage() {
  const [posts, setPosts]     = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState("all")

  async function load() {
    setLoading(true)
    const res  = await fetch(`/api/posts?limit=50&type=blog${filter !== "all" ? `&status=${filter}` : ""}`)
    const json = await res.json()
    setPosts(json.data?.posts || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [filter])

  async function deletePost(id: string) {
    if (!confirm("Delete this post permanently?")) return
    await fetch(`/api/posts/${id}`, { method: "DELETE" })
    toast.success("Post deleted")
    load()
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="Blog Posts" subtitle={`${posts.length} posts`} />
      <div className="p-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex gap-2">
            {["all","published","draft","archived"].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`font-mono text-xs px-3 py-1.5 uppercase tracking-widest transition-colors ${
                  filter === f ? "bg-brand-green text-brand-dark" : "border border-white/10 text-brand-dim hover:border-brand-green/50"
                }`}>{f}</button>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={load} className="btn-secondary"><RefreshCw size={12} /></button>
            <Link href="/admin/posts/new" className="btn-primary"><Plus size={14} />New Post</Link>
          </div>
        </div>

        {/* Table */}
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {["Title","Status","Author","Views","Date","Actions"].map(h => (
                  <th key={h} className="text-left font-mono text-xs text-brand-dim tracking-widest uppercase px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-brand-dim font-mono text-xs">Loading...</td></tr>
              ) : posts.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-brand-dim font-mono text-xs">No posts found</td></tr>
              ) : posts.map(post => (
                <tr key={post._id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <Link href={`/admin/posts/${post._id}`} className="font-medium text-white hover:text-brand-green transition-colors">
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-mono text-xs px-2 py-0.5 ${
                      post.status === "published" ? "text-brand-green border border-brand-green/30"
                      : post.status === "draft" ? "text-brand-dim border border-white/10"
                      : "text-red-400 border border-red-400/30"
                    }`}>{post.status}</span>
                  </td>
                  <td className="px-4 py-3 text-brand-dim">{post.author?.name || "—"}</td>
                  <td className="px-4 py-3 text-brand-dim font-mono">{post.views}</td>
                  <td className="px-4 py-3 text-brand-dim text-xs">{formatDate(post.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Link href={`/admin/posts/${post._id}`} className="p-1.5 text-brand-dim hover:text-brand-text transition-colors"><Pencil size={13} /></Link>
                      <button onClick={() => deletePost(post._id)} className="p-1.5 text-brand-dim hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
                    </div>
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

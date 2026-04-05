'use client'
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import AdminHeader from "@/components/admin/AdminHeader"
import PostEditor from "@/components/admin/PostEditor"

export default function EditPostPage({ params }: { params: { id: string } }) {
  const [post, setPost]       = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/posts/${params.id}`)
      .then(r => r.json())
      .then(j => { setPost(j.data); setLoading(false) })
  }, [params.id])

  if (loading) return <div className="flex-1 flex items-center justify-center text-brand-dim font-mono text-xs">Loading...</div>

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="Edit Post" subtitle={post?.title || ""} />
      <div className="p-6">
        <PostEditor post={post} onSaved={() => router.push("/admin/posts")} />
      </div>
    </div>
  )
}

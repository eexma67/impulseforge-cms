'use client'
import { useRouter } from "next/navigation"
import AdminHeader from "@/components/admin/AdminHeader"
import PostEditor from "@/components/admin/PostEditor"

export default function NewPostPage() {
  const router = useRouter()
  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="New Blog Post" subtitle="Create a new post" />
      <div className="p-6">
        <PostEditor onSaved={() => router.push("/admin/posts")} />
      </div>
    </div>
  )
}

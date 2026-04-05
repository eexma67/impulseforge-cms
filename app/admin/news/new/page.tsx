'use client'
import { useRouter } from "next/navigation"
import AdminHeader from "@/components/admin/AdminHeader"
import PostEditor from "@/components/admin/PostEditor"

export default function NewNewsPage() {
  const router = useRouter()
  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="New News Item" />
      <div className="p-6">
        <PostEditor post={{ type: "news" }} onSaved={() => router.push("/admin/news")} />
      </div>
    </div>
  )
}

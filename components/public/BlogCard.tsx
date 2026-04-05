import Link from "next/link"
import { formatDate, truncate } from "@/lib/utils"

interface BlogCardProps {
  post: {
    _id: string
    title: string
    slug: string
    excerpt?: string
    content: string
    category?: string
    publishedAt?: string
    author?: { name: string }
    type: string
  }
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}
      className="group block bg-brand-dark border border-white/[0.06] p-6 hover:border-brand-green/30 transition-colors">
      <div className="tag mb-3">
        {post.category || post.type} · {formatDate(post.publishedAt || new Date().toISOString())}
      </div>
      <h2 className="font-display text-xl font-bold text-white group-hover:text-brand-green transition-colors mb-3 leading-tight">
        {post.title}
      </h2>
      <p className="text-sm text-brand-dim leading-relaxed mb-4">
        {post.excerpt || truncate(post.content.replace(/<[^>]*>/g,""), 140)}
      </p>
      <span className="font-mono text-xs text-brand-green tracking-widest uppercase">
        Read more →
      </span>
    </Link>
  )
}

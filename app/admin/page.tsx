import AdminHeader from "@/components/admin/AdminHeader"
import { connectDB } from "@/lib/db"
import Post from "@/models/Post"
import User from "@/models/User"
import Media from "@/models/Media"
import { FileText, Users, Image, Eye, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"

async function getStats() {
  await connectDB()
  const [posts, users, media, views] = await Promise.all([
    Post.countDocuments({ status: "published" }),
    User.countDocuments({ active: true }),
    Media.countDocuments(),
    Post.aggregate([{ $group: { _id: null, total: { $sum: "$views" } } }]),
  ])
  const recent = await Post.find().sort({ createdAt: -1 }).limit(5)
    .populate("author","name").select("title status type createdAt views").lean()
  return { posts, users, media, views: views[0]?.total || 0, recent }
}

export default async function AdminDashboard() {
  const { posts, users, media, views, recent } = await getStats()

  const stats = [
    { icon: FileText, label: "Published Posts", value: posts,  color: "text-brand-green" },
    { icon: Users,    label: "Active Users",    value: users,  color: "text-blue-400" },
    { icon: Image,    label: "Media Files",     value: media,  color: "text-purple-400" },
    { icon: Eye,      label: "Total Views",     value: views,  color: "text-amber-400" },
  ]

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="Dashboard" subtitle="Content overview" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card">
              <div className="flex items-center justify-between mb-3">
                <Icon size={16} className={color} />
                <TrendingUp size={12} className="text-brand-dim" />
              </div>
              <div className={`font-display font-bold text-3xl mb-1 ${color}`}>{value}</div>
              <div className="font-mono text-xs text-brand-dim tracking-widest uppercase">{label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="card">
          <h2 className="font-mono text-xs text-brand-green tracking-widest uppercase mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/posts/new" className="btn-primary">+ New Blog Post</Link>
            <Link href="/admin/news/new"  className="btn-secondary">+ New News Item</Link>
            <Link href="/admin/media"     className="btn-secondary">Upload Media</Link>
          </div>
        </div>

        {/* Recent posts */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-xs text-brand-green tracking-widest uppercase">Recent Posts</h2>
            <Link href="/admin/posts" className="font-mono text-xs text-brand-dim hover:text-brand-green">View all →</Link>
          </div>
          <div className="space-y-1">
            {recent.map((post) => (
              <div key={String(post._id)} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <div className="flex items-center gap-3 min-w-0">
                  <Clock size={12} className="text-brand-dim flex-shrink-0" />
                  <Link href={`/admin/posts/${post._id}`}
                    className="font-medium text-sm text-white hover:text-brand-green truncate transition-colors">
                    {post.title}
                  </Link>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                  <span className={`font-mono text-xs ${
                    post.status === "published" ? "text-brand-green" : "text-brand-dim"
                  }`}>{post.status}</span>
                  <span className="text-xs text-brand-dim">{post.views} views</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

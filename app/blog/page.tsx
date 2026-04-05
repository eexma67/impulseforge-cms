import type { Metadata } from "next"
import Navigation from "@/components/public/Navigation"
import Footer from "@/components/public/Footer"
import BlogCard from "@/components/public/BlogCard"

export const metadata: Metadata = { title: "Blog" }

async function getPosts(type = "blog") {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/posts?type=${type}&limit=20`, { next: { revalidate: 60 } })
  const json = await res.json()
  return json.data?.posts || []
}

export default async function BlogPage() {
  const [posts, news] = await Promise.all([getPosts("blog"), getPosts("news")])

  return (
    <main>
      <Navigation />
      <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Blog */}
        <div className="mb-20">
          <div className="tag mb-2">// Technical Insights</div>
          <h1 className="font-display font-bold text-5xl text-white mb-12">Blog</h1>
          {posts.length === 0 ? (
            <div className="card text-center py-16 text-brand-dim font-mono text-xs tracking-widest">
              No posts published yet — check back soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
              {posts.map((p: Record<string,unknown>) => <BlogCard key={String(p._id)} post={p as Parameters<typeof BlogCard>[0]["post"]} />)}
            </div>
          )}
        </div>

        {/* News */}
        {news.length > 0 && (
          <div>
            <div className="tag mb-2">// Latest Updates</div>
            <h2 className="font-display font-bold text-4xl text-white mb-12">Company News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
              {news.map((p: Record<string,unknown>) => <BlogCard key={String(p._id)} post={p as Parameters<typeof BlogCard>[0]["post"]} />)}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  )
}

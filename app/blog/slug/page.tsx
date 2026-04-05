import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Navigation from "@/components/public/Navigation"
import Footer from "@/components/public/Footer"
import { formatDate } from "@/lib/utils"

interface Props { params: { slug: string } }

async function getPost(slug: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/posts/${slug}`, { next: { revalidate: 60 } })
  if (!res.ok) return null
  const json = await res.json()
  return json.data
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) return {}
  return {
    title:       post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    openGraph:   { title: post.title, description: post.excerpt, images: post.seo?.ogImage ? [post.seo.ogImage] : [] },
  }
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params.slug)
  if (!post || post.status !== "published") notFound()

  return (
    <main>
      <Navigation />
      <article className="pt-32 pb-24 px-6 lg:px-12 max-w-3xl mx-auto">
        {post.category && <div className="tag mb-4">{post.category}</div>}
        <h1 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-6">{post.title}</h1>
        <div className="flex items-center gap-4 text-brand-dim font-mono text-xs mb-10 pb-6 border-b border-white/[0.06]">
          {post.author?.name && <span>{post.author.name}</span>}
          <span>·</span>
          <span>{formatDate(post.publishedAt || post.createdAt)}</span>
          {post.tags?.length > 0 && <>
            <span>·</span>
            <span>{post.tags.join(", ")}</span>
          </>}
        </div>
        {post.featuredImage && (
          <img src={post.featuredImage} alt={post.title} className="w-full aspect-video object-cover mb-10" />
        )}
        <div className="prose prose-invert prose-p:text-brand-text prose-headings:text-white prose-code:text-brand-green prose-a:text-brand-green max-w-none leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br>") }} />
      </article>
      <Footer />
    </main>
  )
}

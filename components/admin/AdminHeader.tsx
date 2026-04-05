'use client'
import Link from "next/link"
import { ExternalLink } from "lucide-react"

interface Props { title: string; subtitle?: string }

export default function AdminHeader({ title, subtitle }: Props) {
  return (
    <header className="h-16 bg-brand-dark2 border-b border-white/[0.06] flex items-center justify-between px-6 flex-shrink-0">
      <div>
        <h1 className="font-display font-bold text-white text-lg">{title}</h1>
        {subtitle && <p className="font-mono text-xs text-brand-dim">{subtitle}</p>}
      </div>
      <Link href="/" target="_blank"
        className="flex items-center gap-2 font-mono text-xs text-brand-dim hover:text-brand-green transition-colors">
        <ExternalLink size={12} /> View site
      </Link>
    </header>
  )
}

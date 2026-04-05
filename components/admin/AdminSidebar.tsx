'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FileText, Users, Image, Settings, Zap, LogOut, Newspaper } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/admin",          icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/posts",    icon: FileText,         label: "Blog Posts" },
  { href: "/admin/news",     icon: Newspaper,        label: "News" },
  { href: "/admin/media",    icon: Image,            label: "Media" },
  { href: "/admin/users",    icon: Users,            label: "Users" },
  { href: "/admin/settings", icon: Settings,         label: "Settings" },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" })
    window.location.href = "/login"
  }

  return (
    <aside className="w-56 flex-shrink-0 bg-brand-dark2 border-r border-white/[0.06] flex flex-col min-h-screen">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-white/[0.06]">
        <Link href="/" className="font-display font-bold text-brand-green tracking-widest flex items-center gap-2">
          <Zap size={16} className="text-brand-green" />
          ImpulseForge
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-0.5">
        <p className="font-mono text-[10px] text-brand-dim tracking-widest uppercase px-3 py-2">Content</p>
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link key={href} href={href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 font-mono text-xs tracking-widest uppercase transition-colors rounded-sm",
              pathname === href
                ? "text-brand-green border-l-2 border-brand-green pl-[10px] bg-brand-green/5"
                : "text-brand-dim hover:text-brand-text hover:bg-white/[0.03]"
            )}>
            <Icon size={14} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/[0.06]">
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 font-mono text-xs tracking-widest uppercase text-brand-dim hover:text-red-400 transition-colors">
          <LogOut size={14} />
          Log out
        </button>
      </div>
    </aside>
  )
}

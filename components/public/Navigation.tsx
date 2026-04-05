'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export default function Navigation() {
  const pathname = usePathname()
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 h-20 transition-all",
      scrolled ? "bg-brand-dark/95 border-b border-white/[0.06] backdrop-blur-md" : "bg-transparent"
    )}>
      {/* Logo */}
      <Link href="/" className="font-display font-bold text-xl tracking-widest text-brand-green">
        Impulse<span className="text-brand-dim font-normal">Forge</span>
      </Link>

      {/* Desktop nav */}
      <ul className="hidden md:flex items-center gap-8">
        {links.map(l => (
          <li key={l.href}>
            <Link href={l.href}
              className={cn(
                "font-mono text-xs tracking-widest uppercase transition-colors",
                pathname === l.href ? "text-brand-green" : "text-brand-dim hover:text-brand-text"
              )}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/contact" className="btn-primary text-xs">
            Get in Touch
          </Link>
        </li>
      </ul>

      {/* Mobile toggle */}
      <button className="md:hidden text-brand-dim" onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-brand-dark2 border-b border-white/[0.06] p-6">
          <ul className="flex flex-col gap-4">
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}
                  className="font-mono text-sm text-brand-dim hover:text-brand-green uppercase tracking-widest">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

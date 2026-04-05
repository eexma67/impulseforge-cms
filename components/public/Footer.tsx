import Link from "next/link"

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-brand-dark2 px-6 lg:px-12 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="font-display font-bold text-lg text-brand-green tracking-widest">
          Impulse<span className="text-brand-dim font-normal">Forge</span>
        </Link>
        <p className="font-mono text-xs text-brand-dim tracking-widest text-center">
          © {year} ImpulseForge Ltd — FPGA &amp; RFSoC DSP Consultancy
        </p>
        <p className="font-mono text-xs text-brand-dim/40">Every h[n] Precisely Crafted</p>
      </div>
    </footer>
  )
}

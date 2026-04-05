import type { Metadata } from "next"
import Navigation from "@/components/public/Navigation"
import Footer from "@/components/public/Footer"
import Link from "next/link"

export const metadata: Metadata = { title: "About" }

const credentials = [
  "AMD Xilinx Alliance Partner — DSP & Signal Processing",
  "JESD204B/C Implementation & Test Experience",
  "NDA-ready — Defence and Aerospace Projects Accepted",
  "Nottingham, UK — available globally for remote engagements",
]

export default function AboutPage() {
  return (
    <main>
      <Navigation />
      <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="tag mb-2">// About ImpulseForge</div>
        <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-16">
          Deep Expertise.<br /><em className="not-italic text-brand-green">Forged in Hardware.</em>
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <p className="text-brand-dim leading-relaxed text-lg mb-6">
              ImpulseForge is an independent DSP engineering consultancy specialising in FPGA and RFSoC-based systems.
              We work with defence contractors, test & measurement companies, telecommunications innovators, and research institutions worldwide.
            </p>
            <p className="text-brand-dim leading-relaxed">
              Founded by engineers with decades of experience in high-performance signal processing, we bring the depth
              of a specialist with the flexibility of an independent consultancy.
            </p>
          </div>
          <div className="space-y-3">
            {credentials.map((c, i) => (
              <div key={i} className="flex gap-3 font-mono text-sm text-brand-dim">
                <span className="text-brand-green mt-0.5">✓</span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center">
          <Link href="/contact" className="btn-primary">Work with us</Link>
        </div>
      </div>
      <Footer />
    </main>
  )
}

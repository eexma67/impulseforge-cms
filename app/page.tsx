import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/public/Navigation"
import Footer from "@/components/public/Footer"
import BlogCard from "@/components/public/BlogCard"

export const metadata: Metadata = { title: "ImpulseForge — FPGA & RFSoC DSP Consultancy" }

async function getPosts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/posts?limit=3&type=blog`, { next: { revalidate: 60 } })
    const json = await res.json()
    return json.data?.posts || []
  } catch { return [] }
}

const services = [
  { num: "01", title: "RFSoC Architecture", desc: "Full-stack RFSoC design using AMD Zynq UltraScale+. Integrating RF data converters, DSP engines, and ARM cores." },
  { num: "02", title: "FPGA DSP Design", desc: "High-performance pipelines in VHDL, Verilog, and HLS. FIR/IIR filters, FFTs, NCOs, and custom arithmetic cores." },
  { num: "03", title: "High-Speed Interfaces", desc: "JESD204B/C, Multi-Gbps SerDes, PCIe Gen4. Signal integrity analysis and board-level compliance validation." },
  { num: "04", title: "Algorithm Development", desc: "Fixed-point DSP algorithm design, MATLAB/Python simulation. Beamforming, channel estimation, synchronisation." },
  { num: "05", title: "Radar & Defence DSP", desc: "Waveform generation, pulse compression, clutter filtering for EW, SIGINT, and phased-array radar platforms." },
  { num: "06", title: "Verification & Optimisation", desc: "UVM testbenches, co-simulation with Python/MATLAB, timing closure and resource optimisation." },
]

export default async function Home() {
  const posts = await getPosts()

  return (
    <main className="relative">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 lg:px-12 pt-24 pb-16 overflow-hidden">
        <div className="relative z-10 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-brand-green" />
            <span className="font-mono text-xs tracking-[0.3em] text-brand-green uppercase">High-Performance DSP Engineering</span>
          </div>
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] tracking-tight mb-8">
            Precision at<br />Every <em className="not-italic text-brand-green">Impulse.</em>
          </h1>
          <p className="text-brand-dim text-lg font-light leading-relaxed max-w-xl mb-10">
            Expert consultancy for FPGA and RFSoC digital signal processing.
            From algorithm conception to hardware deployment — clean, performant RTL at every clock cycle.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">Start a Project</Link>
            <Link href="/blog" className="btn-secondary">Our Insights →</Link>
          </div>
        </div>
        {/* Decorative corner */}
        <div className="absolute bottom-0 right-0 w-64 h-64 border-l border-t border-brand-green/10 pointer-events-none" />
      </section>

      {/* Tech ticker */}
      <div className="overflow-hidden border-y border-white/[0.06] bg-brand-dark2 py-3">
        <div className="flex whitespace-nowrap animate-[ticker_25s_linear_infinite]">
          {["Xilinx Zynq UltraScale+","AMD RFSoC Gen3","Intel Agilex","JESD204B/C","DDC/DUC",
            "Multi-Gbps SerDes","VHDL/Verilog/HLS","PCIe Gen4","5G NR Processing","Radar/EW DSP",
            "Xilinx Zynq UltraScale+","AMD RFSoC Gen3","Intel Agilex","JESD204B/C","DDC/DUC",
            "Multi-Gbps SerDes","VHDL/Verilog/HLS","PCIe Gen4","5G NR Processing","Radar/EW DSP",
          ].map((t, i) => (
            <span key={i} className="font-mono text-xs text-brand-dim tracking-[0.2em] uppercase px-10">
              <span className="text-brand-green mr-2">//</span>{t}
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="tag mb-2">// What We Do</div>
            <h2 className="font-display font-bold text-4xl text-white">End-to-End DSP <em className="not-italic text-brand-green">Engineering Services</em></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
            {services.map(s => (
              <div key={s.num} className="bg-brand-dark2 p-8 group hover:bg-brand-dark3 transition-colors relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-brand-green scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <div className="font-mono text-2xl text-brand-green/50 mb-5">{s.num}</div>
                <h3 className="font-display font-bold text-xl text-white mb-3">{s.title}</h3>
                <p className="text-brand-dim text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest posts */}
      {posts.length > 0 && (
        <section className="px-6 lg:px-12 py-24 bg-brand-dark2 border-y border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <div className="tag mb-2">// Technical Insights</div>
                <h2 className="font-display font-bold text-4xl text-white">From the <em className="not-italic text-brand-green">Blog</em></h2>
              </div>
              <Link href="/blog" className="btn-secondary hidden md:flex">All Posts →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06]">
              {posts.map((p: Record<string, unknown>) => <BlogCard key={String(p._id)} post={p as Parameters<typeof BlogCard>[0]["post"]} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-6 lg:px-12 py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="tag mb-4">// Get In Touch</div>
          <h2 className="font-display font-bold text-4xl text-white mb-4">
            Ready to Build <em className="not-italic text-brand-green">Something Exceptional?</em>
          </h2>
          <p className="text-brand-dim mb-8">We respond within 48 hours and offer a free 30-minute technical scope call.</p>
          <Link href="/contact" className="btn-primary">Send a Brief</Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

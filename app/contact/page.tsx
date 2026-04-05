import type { Metadata } from "next"
import Navigation from "@/components/public/Navigation"
import Footer from "@/components/public/Footer"
import ContactForm from "@/components/public/ContactForm"
import { Mail, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = { title: "Contact" }

const info = [
  { icon: Mail,   label: "Email",    value: "hello@impulseforge.io" },
  { icon: MapPin, label: "Location", value: "Nottingham, UK" },
  { icon: Clock,  label: "Response", value: "Within 48 hours" },
]

export default function ContactPage() {
  return (
    <main>
      <Navigation />
      <div className="pt-32 pb-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="tag mb-2">// Get In Touch</div>
        <h1 className="font-display font-bold text-5xl text-white mb-4">
          Start a <em className="not-italic text-brand-green">Project</em>
        </h1>
        <p className="text-brand-dim text-lg mb-16 max-w-xl">
          Tell us about your requirements. We offer a free 30-minute technical scope call for all new enquiries.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
          <div className="space-y-6">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card flex items-start gap-4">
                <Icon size={16} className="text-brand-green mt-1 flex-shrink-0" />
                <div>
                  <div className="font-mono text-xs text-brand-dim tracking-widest uppercase mb-1">{label}</div>
                  <div className="font-display font-bold text-white">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

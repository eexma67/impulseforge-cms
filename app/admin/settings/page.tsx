'use client'
import { useEffect, useState } from "react"
import AdminHeader from "@/components/admin/AdminHeader"
import { Save } from "lucide-react"
import toast from "react-hot-toast"

interface Settings {
  siteName: string; siteTagline: string; contactEmail: string
  linkedinUrl: string; twitterUrl: string; githubUrl: string
  analyticsId: string; maintenanceMode: string
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Partial<Settings>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(j => setSettings(j.data || {}))
  }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault(); setSaving(true)
    const res = await fetch("/api/settings", {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    })
    if (res.ok) toast.success("Settings saved!")
    else toast.error("Save failed")
    setSaving(false)
  }

  const field = (key: keyof Settings, label: string, type = "text") => (
    <div>
      <label className="label">{label}</label>
      <input type={type} className="input" value={settings[key] || ""}
        onChange={e => setSettings(p => ({ ...p, [key]: e.target.value }))} />
    </div>
  )

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="Settings" subtitle="Site configuration" />
      <div className="p-6">
        <form onSubmit={save} className="max-w-2xl space-y-6">
          <div className="card space-y-4">
            <h3 className="font-mono text-xs text-brand-green tracking-widest uppercase">General</h3>
            {field("siteName",   "Site Name")}
            {field("siteTagline","Tagline")}
            {field("contactEmail","Contact Email","email")}
          </div>
          <div className="card space-y-4">
            <h3 className="font-mono text-xs text-brand-green tracking-widest uppercase">Social Links</h3>
            {field("linkedinUrl","LinkedIn URL","url")}
            {field("twitterUrl", "Twitter/X URL","url")}
            {field("githubUrl",  "GitHub URL","url")}
          </div>
          <div className="card space-y-4">
            <h3 className="font-mono text-xs text-brand-green tracking-widest uppercase">Analytics</h3>
            {field("analyticsId","Google Analytics ID")}
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            <Save size={14} />{saving ? "Saving..." : "Save Settings"}
          </button>
        </form>
      </div>
    </div>
  )
}

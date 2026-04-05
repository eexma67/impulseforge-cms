'use client'
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import toast from "react-hot-toast"
import { Send, Loader2 } from "lucide-react"

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof schema>

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit(data: FormData) {
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.message)
      toast.success("Message sent! We'll reply within 48 hours.")
      reset()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to send message")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="label">Name *</label>
          <input {...register("name")} className="input" placeholder="John Smith" />
          {errors.name && <p className="text-red-400 text-xs mt-1 font-mono">{errors.name.message}</p>}
        </div>
        <div>
          <label className="label">Email *</label>
          <input {...register("email")} className="input" placeholder="john@company.com" type="email" />
          {errors.email && <p className="text-red-400 text-xs mt-1 font-mono">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label className="label">Subject *</label>
        <input {...register("subject")} className="input" placeholder="Project enquiry — RFSoC architecture" />
        {errors.subject && <p className="text-red-400 text-xs mt-1 font-mono">{errors.subject.message}</p>}
      </div>
      <div>
        <label className="label">Message *</label>
        <textarea {...register("message")} className="input min-h-[160px] resize-y" placeholder="Tell us about your project..." />
        {errors.message && <p className="text-red-400 text-xs mt-1 font-mono">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
        {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  )
}

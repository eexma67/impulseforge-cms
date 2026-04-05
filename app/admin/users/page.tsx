'use client'
import { useEffect, useState } from "react"
import AdminHeader from "@/components/admin/AdminHeader"
import UserTable from "@/components/admin/UserTable"
import { Plus, X } from "lucide-react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"

interface FormData { name: string; email: string; password: string; role: string }

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [showForm, setShowForm] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>()

  async function load() {
    const res = await fetch("/api/users")
    const json = await res.json()
    setUsers(json.data || [])
  }

  useEffect(() => { load() }, [])

  async function onCreate(data: FormData) {
    const res = await fetch("/api/users", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    const json = await res.json()
    if (!res.ok) { toast.error(json.message); return }
    toast.success("User created")
    reset(); setShowForm(false); load()
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <AdminHeader title="Users" subtitle="Manage team access" />
      <div className="p-6 space-y-6">
        <div className="flex justify-end">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? <X size={14} /> : <Plus size={14} />}
            {showForm ? "Cancel" : "New User"}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3 className="font-mono text-xs text-brand-green tracking-widest uppercase mb-5">Create New User</h3>
            <form onSubmit={handleSubmit(onCreate)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="label">Name</label>
                <input {...register("name", { required: true })} className="input" placeholder="Full Name" />
              </div>
              <div>
                <label className="label">Email</label>
                <input {...register("email", { required: true })} type="email" className="input" placeholder="email@domain.com" />
              </div>
              <div>
                <label className="label">Password</label>
                <input {...register("password", { required: true, minLength: 8 })} type="password" className="input" placeholder="Min 8 chars" />
              </div>
              <div>
                <label className="label">Role</label>
                <select {...register("role")} className="input">
                  <option value="user">User</option>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="md:col-span-2 lg:col-span-4">
                <button type="submit" className="btn-primary">Create User</button>
              </div>
            </form>
          </div>
        )}

        <div className="card overflow-hidden">
          <UserTable users={users} onRefresh={load} />
        </div>
      </div>
    </div>
  )
}

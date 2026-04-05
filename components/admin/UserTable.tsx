'use client'
import { useState } from "react"
import toast from "react-hot-toast"
import { Trash2, UserCheck, UserX, Shield } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface User {
  _id: string; name: string; email: string
  role: string; active: boolean; createdAt: string; lastLogin?: string
}

export default function UserTable({ users, onRefresh }: { users: User[], onRefresh: () => void }) {
  const [loading, setLoading] = useState<string | null>(null)

  async function updateUser(id: string, data: Partial<User>) {
    setLoading(id)
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Update failed")
      toast.success("User updated")
      onRefresh()
    } catch { toast.error("Update failed") }
    finally { setLoading(null) }
  }

  async function deleteUser(id: string) {
    if (!confirm("Delete this user permanently?")) return
    setLoading(id)
    try {
      await fetch(`/api/users/${id}`, { method: "DELETE" })
      toast.success("User deleted")
      onRefresh()
    } catch { toast.error("Delete failed") }
    finally { setLoading(null) }
  }

  const roleBadge = (role: string) => ({
    admin:  "bg-brand-green/20 text-brand-green",
    editor: "bg-blue-500/20 text-blue-400",
    user:   "bg-white/10 text-brand-dim",
  }[role] || "bg-white/10 text-brand-dim")

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.06] text-left">
            {["Name","Email","Role","Status","Last Login","Actions"].map(h => (
              <th key={h} className="font-mono text-xs text-brand-dim tracking-widest uppercase px-4 py-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
              <td className="px-4 py-3 font-medium text-white">{user.name}</td>
              <td className="px-4 py-3 text-brand-dim">{user.email}</td>
              <td className="px-4 py-3">
                <span className={`font-mono text-xs px-2 py-1 ${roleBadge(user.role)}`}>{user.role}</span>
              </td>
              <td className="px-4 py-3">
                <span className={`font-mono text-xs ${user.active ? "text-brand-green" : "text-red-400"}`}>
                  {user.active ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="px-4 py-3 text-brand-dim text-xs">
                {user.lastLogin ? formatDate(user.lastLogin) : "Never"}
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button onClick={() => updateUser(user._id, { active: !user.active })}
                    disabled={loading === user._id}
                    className="p-1.5 text-brand-dim hover:text-brand-text transition-colors" title={user.active ? "Deactivate" : "Activate"}>
                    {user.active ? <UserX size={14} /> : <UserCheck size={14} />}
                  </button>
                  <button onClick={() => deleteUser(user._id)} disabled={loading === user._id}
                    className="p-1.5 text-brand-dim hover:text-red-400 transition-colors" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {users.length === 0 && (
        <div className="text-center py-12 text-brand-dim font-mono text-xs">No users found</div>
      )}
    </div>
  )
}

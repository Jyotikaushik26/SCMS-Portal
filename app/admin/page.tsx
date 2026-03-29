"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function AdminPanel() {

  const [complaints, setComplaints] = useState<any[]>([])
  const [filter, setFilter] = useState("All")
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null)
  const [adminEmail, setAdminEmail] = useState<string | null>(null)

useEffect(() => {
  const email = localStorage.getItem("email")
  setAdminEmail(email)
}, [])

  useEffect(() => {
    const role = localStorage.getItem("role")
    if (role !== "admin") {
      window.location.href = "/"
    }
  }, [])

  const fetchComplaints = async () => {
    const res = await fetch("/api/admin/complaints")
    const data = await res.json()
    setComplaints(data)
  }

  useEffect(() => {
    fetchComplaints()
  }, [])

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/admin/update-status", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status })
    })

    fetchComplaints()
  }

  const filtered = complaints.filter(c =>
    filter === "All" ? true : c.status === filter
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-10">

      <h1 className="text-4xl font-bold mb-8 text-indigo-400">
        Admin Dashboard
      </h1>


{/* ADMIN PROFILE */}

<div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-8 flex items-center gap-6">

  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold shadow-lg">

    {adminEmail?.charAt(0).toUpperCase()}
  </div>

  <div className="flex-1">
    <h2 className="text-xl font-semibold">
      Admin
    </h2>

    <p className="text-gray-400 text-sm">
      {adminEmail}
    </p>
  </div>

  <Link href="/admin/profile">
  <button className="bg-indigo-600 px-4 py-2 rounded-lg">
    Edit Profile
  </button>
</Link>

</div>





      {/* FILTER */}
      <div className="mb-8 flex gap-3">
        {["All", "Pending", "Resolved"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition ${
              filter === f
                ? "bg-indigo-500"
                : "bg-slate-700 hover:bg-slate-600"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div className="bg-slate-800/60 backdrop-blur-lg rounded-2xl p-6 shadow-xl">

        <table className="w-full text-left border-collapse">

          <thead>
            <tr className="text-gray-400 text-sm border-b border-slate-700">
              <th className="py-3">Title</th>
              <th>Description</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((c: any) => (

              <tr
                key={c._id}
                className="border-b border-slate-700 hover:bg-slate-700/30 transition"
              >

                <td className="py-4 font-medium">{c.title}</td>

                {/* ✅ SHORT DESCRIPTION */}
                <td className="max-w-xs">
                  <p className="line-clamp-2 text-sm text-gray-300">
                    {c.description}
                  </p>
                  <button
                    onClick={() => setSelectedComplaint(c)}
                    className="text-indigo-400 text-xs mt-1"
                  >
                    Read More
                  </button>
                </td>

                <td className="text-sm">{c.studentEmail}</td>

                {/* STATUS */}
                <td>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium
                    ${c.status === "Pending"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-green-500/20 text-green-400"
                    }`}>
                    {c.status}
                  </span>
                </td>

                {/* ACTION */}
                <td className="flex gap-2">

                  <button
                    onClick={() => updateStatus(c._id, "Pending")}
                    className="bg-yellow-500/80 hover:bg-yellow-500 px-3 py-1 rounded text-xs"
                  >
                    Pending
                  </button>

                  <button
                    onClick={() => updateStatus(c._id, "Resolved")}
                    className="bg-green-600 hover:bg-green-500 px-3 py-1 rounded text-xs"
                  >
                    Resolve
                  </button>

                </td>

              </tr>

            ))}
          </tbody>

        </table>
      </div>

      {/* ✅ MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

          <div className="bg-slate-900 p-6 rounded-xl max-w-lg w-full shadow-lg">

            <h2 className="text-xl font-bold mb-4 text-indigo-400">
              {selectedComplaint.title}
            </h2>

            <p className="text-gray-300 mb-4">
              {selectedComplaint.description}
            </p>

            <button
              onClick={() => setSelectedComplaint(null)}
              className="bg-red-500 px-4 py-2 rounded"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

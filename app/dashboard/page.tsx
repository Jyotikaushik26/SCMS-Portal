
"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    LineChart,
    Line
} from "recharts"

export default function Dashboard() {

    const [complaints, setComplaints] = useState<any[]>([])
    const [notifications, setNotifications] = useState<any[]>([])
    const [showNotifPanel, setShowNotifPanel] = useState(false)

    const [showRecent, setShowRecent] = useState(false)
    const [prevComplaints, setPrevComplaints] = useState<any[]>([])
    const [profile, setProfile] = useState<any>(null)

    const [email, setEmail] = useState<string | null>(null)

    const unreadCount = notifications.filter(n => !n.read).length


    const addNotification = (message: string, createdAt?: string) => {
        const newNotif = {
            id: Date.now(),
            message,
            time: createdAt ? formatTime(createdAt) : formatTime(new Date().toISOString()),
            read: false
        }

        setNotifications((prev) => {
            if (prev.some(n => n.message === message)) return prev
            return [newNotif, ...prev]
        })
    }



    const formatTime = (dateString: string) => {
        const date = new Date(dateString)

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        })
    }



    useEffect(() => {
        const storedEmail = localStorage.getItem("studentEmail")
        setEmail(storedEmail)
    }, [])


    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        resolved: 0
    })

    /* FETCH DASHBOARD STATS */

    useEffect(() => {
        if (!email) return

        fetch(`/api/dashboard?email=${email}`)
            .then(res => res.json())
            .then(data => setStats(data))

    }, [email])



    /* FETCH PROFILE */

    useEffect(() => {

        if (!email) return

        fetch(`/api/profile?email=${email}`)
            .then(res => res.json())
            .then(data => setProfile(data))

    }, [email])

    /* LIVE COMPLAINT UPDATES */

    useEffect(() => {
        if (!email) return

        const interval = setInterval(async () => {

            const res = await fetch(`/api/my-complaints?email=${email}`)
            const data = await res.json()

            setComplaints((prev) => {

                if (data.length > prev.length) {
                    addNotification("New complaint submitted!", data[data.length - 1]?.createdAt)

                }

                data.forEach((c: any) => {
                    const old = prevComplaints.find((p: any) => p._id === c._id)

                    if (old && old.status !== c.status) {
                        addNotification(
                            `Complaint "${c.title}" updated to ${c.status}`,
                            c.createdAt
                        )


                    }
                })
                return data
            })
            setPrevComplaints(data)




        }, 5000)

        return () => clearInterval(interval)

    }, [email])

    /* INITIAL COMPLAINT FETCH */

    useEffect(() => {
        if (!email) return

        const fetchComplaints = async () => {
            const res = await fetch(`/api/my-complaints?email=${email}`)
            const data = await res.json()
            setComplaints(data)
            setPrevComplaints(data)
        }

        fetchComplaints()
    }, [email])


    /* MONTHLY GRAPH DATA */

    const monthlyData = Array.from({ length: 12 }, (_, i) => {

        const count = complaints.filter((c: any) => {

            const d = new Date(c.createdAt)
            return d.getMonth() === i

        }).length

        return {
            month: new Date(0, i).toLocaleString("default", { month: "short" }),
            complaints: count
        }

    })

    const statusData = [
        { name: "Pending", value: stats.pending },
        { name: "Resolved", value: stats.resolved }
    ]

    return (

        <div className="min-h-screen flex bg-slate-900 text-white">

            {/* SIDEBAR */}

            <div className="w-64 bg-slate-800 p-6 hidden md:block">

                <h1 className="text-2xl font-bold text-indigo-400 mb-10">
                    SCMS Portal
                </h1>

                <nav className="space-y-4">

                    <Link href="/dashboard">
                        <div className="hover:bg-slate-700 p-3 rounded-lg cursor-pointer">
                            Dashboard
                        </div>
                    </Link>

                    <Link href="/dashboard/complaint">
                        <div className="hover:bg-slate-700 p-3 rounded-lg cursor-pointer">
                            Submit Complaint
                        </div>
                    </Link>

                    <Link href="/dashboard/my-complaints">
                        <div className="hover:bg-slate-700 p-3 rounded-lg cursor-pointer">
                            My Complaints
                        </div>
                    </Link>

                </nav>

            </div>

            {/* MAIN AREA */}

            <div className="flex-1 p-10">

                {/* TOP BAR */}

                <div className="flex justify-between items-center mb-10">

                    <h2 className="text-3xl font-bold">
                        Welcome {profile?.name || "Student"}
                    </h2>

                    <Link href="/login">
                        <button className="bg-red-500 px-4 py-2 rounded-lg">
                            Logout
                        </button>
                    </Link>

                    <div className="relative">

                        <button
                            onClick={() => {
                                setShowNotifPanel(!showNotifPanel)

                                // ✅ open करते ही सब read
                                setNotifications(prev =>
                                    prev.map(n => ({ ...n, read: true }))
                                )
                            }}
                            className="relative bg-slate-700 px-3 py-2 rounded-lg"
                        >
                            🔔

                            {unreadCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {showNotifPanel && (
                            <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-lg p-4 max-h-96 overflow-y-auto z-50">

                                <h3 className="text-sm text-gray-400 mb-3">
                                    Notifications
                                </h3>

                                {notifications.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No notifications</p>
                                ) : (
                                    notifications.map((n) => (

                                        <div
                                            key={n.id}
                                            className={`mb-3 p-3 rounded-lg flex justify-between items-start
            ${n.read ? "bg-slate-700" : "bg-indigo-600/30 border border-indigo-500"}`}
                                        >

                                            <div>
                                                <p className="text-sm">{n.message}</p>
                                                <p className="text-xs text-gray-400">{n.time}</p>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    setNotifications(prev =>
                                                        prev.filter(item => item.id !== n.id)
                                                    )
                                                }
                                                className="text-red-400 text-xs"
                                            >
                                                ✖
                                            </button>

                                        </div>

                                    ))
                                )}

                            </div>
                        )}

                    </div>

                </div>



                {/* PROFILE CARD */}

                {profile && (

                    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-10 flex items-center gap-6">

                        <img
                            src={profile.avatar || "/default-avatar.png"}
                            className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500"
                        />

                        <div className="flex-1">

                            <h3 className="text-xl font-semibold">
                                {profile.name || "Student"}
                            </h3>

                            <p className="text-gray-400 text-sm">
                                {profile?.email || "No Email"}

                            </p>

                            <p className="text-gray-300 text-sm mt-2">
                                {profile.bio || "Write something about yourself"}
                            </p>

                        </div>

                        <Link href="/dashboard/profile">

                            <button className="bg-indigo-600 px-4 py-2 rounded-lg">
                                Edit Profile
                            </button>

                        </Link>

                    </div>

                )}

                {/* STATS */}

                <div className="grid md:grid-cols-3 gap-6 mb-12">

                    <div className="bg-slate-800 p-6 rounded-xl text-center">

                        <h3 className="text-gray-400">
                            Total Complaints
                        </h3>

                        <p className="text-3xl font-bold text-indigo-400 mt-2">
                            {stats.total}
                        </p>

                    </div>

                    <div className="bg-slate-800 p-6 rounded-xl text-center">

                        <h3 className="text-gray-400">
                            Pending
                        </h3>

                        <p className="text-3xl font-bold text-yellow-400 mt-2">
                            {stats.pending}
                        </p>

                    </div>

                    <div className="bg-slate-800 p-6 rounded-xl text-center">

                        <h3 className="text-gray-400">
                            Resolved
                        </h3>

                        <p className="text-3xl font-bold text-green-400 mt-2">
                            {stats.resolved}
                        </p>

                    </div>

                </div>

                {/* GRAPHS */}

                <div className="grid md:grid-cols-2 gap-6 mb-12">

                    <div className="bg-slate-800 p-6 rounded-xl">

                        <h2 className="text-lg font-semibold mb-4">
                            Monthly Complaints
                        </h2>

                        <ResponsiveContainer width="100%" height={260}>

                            <LineChart data={monthlyData}>

                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />

                                <XAxis dataKey="month" stroke="#ccc" />

                                <YAxis stroke="#ccc" />

                                <Tooltip />

                                <Line
                                    type="monotone"
                                    dataKey="complaints"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                />

                            </LineChart>

                        </ResponsiveContainer>

                    </div>

                    <div className="bg-slate-800 p-6 rounded-xl">

                        <h2 className="text-lg font-semibold mb-4">
                            Complaint Statistics
                        </h2>

                        <ResponsiveContainer width="100%" height={260}>

                            <BarChart data={statusData}>

                                <CartesianGrid strokeDasharray="3 3" stroke="#444" />

                                <XAxis dataKey="name" stroke="#ccc" />

                                <YAxis stroke="#ccc" />

                                <Tooltip />

                                <Bar dataKey="value" fill="#6366f1" />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>

                {/* RECENT COMPLAINTS */}

                <div
                    onClick={() => setShowRecent(!showRecent)}
                    className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4 cursor-pointer hover:bg-slate-700 transition flex justify-between items-center"
                >

                    <div className="flex items-center gap-3">

                        <div className="w-9 h-9 flex items-center justify-center bg-indigo-500/20 text-indigo-400 rounded-lg">
                            🧾
                        </div>

                        <h3 className="text-lg font-semibold">
                            Recent Complaints
                        </h3>

                    </div>

                    <span className="text-xl text-gray-400">
                        {showRecent ? "▲" : "▼"}
                    </span>

                </div>

                {showRecent && (

                    <div className="bg-slate-800 rounded-xl p-6 mb-12 overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="border-b border-slate-700">

                                <tr className="text-gray-400">

                                    <th className="py-3">Title</th>
                                    <th>Status</th>
                                    <th>Date</th>

                                </tr>

                            </thead>

                            <tbody>

                                {complaints.slice(0, 5).map((c: any) => {

                                   const date = formatTime(c.createdAt)


                                    return (

                                        <tr key={c._id} className="border-b border-slate-700">

                                            <td className="py-3">{c.title}</td>

                                            <td>

                                                <span className={`px-3 py-1 rounded-full text-sm
${c.status === "Pending"
                                                        ? "bg-yellow-500/20 text-yellow-400"
                                                        : "bg-green-500/20 text-green-400"
                                                    }`}>
                                                    {c.status}
                                                </span>

                                            </td>

                                            <td className="text-gray-400">{date}</td>

                                        </tr>

                                    )

                                })}

                            </tbody>

                        </table>

                    </div>

                )}

                {/* QUICK ACTIONS */}

                <h3 className="text-xl font-semibold mb-4">
                    Quick Actions
                </h3>

                <div className="grid md:grid-cols-2 gap-6">

                    <Link href="/dashboard/complaint">

                        <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 cursor-pointer">

                            <h4 className="text-lg font-semibold">
                                Submit New Complaint
                            </h4>

                            <p className="text-gray-400 mt-2">
                                Create a complaint about hostel, academics, transport or technical issues.
                            </p>

                        </div>

                    </Link>

                    <Link href="/dashboard/my-complaints">

                        <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 cursor-pointer">

                            <h4 className="text-lg font-semibold">
                                View My Complaints
                            </h4>

                            <p className="text-gray-400 mt-2">
                                Track status of all your submitted complaints.
                            </p>

                        </div>

                    </Link>

                </div>

            </div>

        </div>

    )

}

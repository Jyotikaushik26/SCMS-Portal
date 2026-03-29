"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function LoginPage() {

  const router = useRouter();


const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [role, setRole] = useState("student");

const handleLogin = async () => {

  // 🔐 ADMIN LOGIN
  if (role === "admin") {

    const adminEmails = ["admin@gmail.com", "jyotigdschce@gmail.com"]

  if (adminEmails.includes(email) && password === "admin123") {

      localStorage.setItem("studentEmail", email)
      localStorage.setItem("role", "admin")

      alert("Admin Login Successful")
      router.push("/admin")
      return
    } else {
      alert("Invalid admin credentials")
      return
    }
  }

  // 👤 STUDENT LOGIN
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  })

  const data = await res.json()

  if (res.ok) {

    localStorage.setItem("studentEmail", email)
    localStorage.setItem("role", "student")

    alert("Login Successful")
    router.push("/dashboard")

  } else {
    alert(data.message)
  }
}

return(

<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 px-6">

<div className="w-full max-w-5xl grid md:grid-cols-2 bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">

<div className="p-10 flex flex-col justify-center bg-gradient-to-br from-indigo-600 to-purple-600">

<h1 className="text-4xl font-bold text-white mb-4">
SCMS Portal
</h1>

<p className="text-indigo-100 mb-6">
Submit complaints and track resolution easily through the portal.
</p>

</div>

<div className="p-10 flex flex-col justify-center">

<h2 className="text-3xl font-bold text-indigo-400 mb-6">
Student Login
</h2>

<div className="flex gap-4 mb-4">
  <button
    onClick={() => setRole("student")}
    className={`px-4 py-2 rounded ${
      role === "student" ? "bg-indigo-600" : "bg-slate-700"
    }`}
  >
    Student
  </button>

  <button
    onClick={() => setRole("admin")}
    className={`px-4 py-2 rounded ${
      role === "admin" ? "bg-indigo-600" : "bg-slate-700"
    }`}
  >
    Admin
  </button>
</div>


<input
type="email"
placeholder="College Email"
className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-600 text-white"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-600 text-white"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={handleLogin}
className="w-full bg-indigo-600 p-3 rounded-lg"
>
Login
</button>

<div className="mt-6 text-center">

<p className="text-gray-400 text-sm mb-2">
Don't have an account?
</p>

<Link href="/register">
<button className="border border-indigo-500 px-5 py-2 rounded-lg text-indigo-400">
Create Account
</button>
</Link>

</div>

</div>

</div>

</div>

)

}

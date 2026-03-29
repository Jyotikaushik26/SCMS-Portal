"use client"

import { useState } from "react"
import Link from "next/link"

export default function SubmitComplaint(){

const [title,setTitle] = useState("")
const [category,setCategory] = useState("")
const [description,setDescription] = useState("")

const handleSubmit = async (e: any) => {
  e.preventDefault()

  if (!title || !category || !description) {
    alert("Please fill all fields")
    return
  }

  // ✅ email properly fetch
  const email = localStorage.getItem("studentEmail")

  if (!email) {
    alert("User not logged in")
    return
  }

  try {
    const res = await fetch("/api/complaint", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        category,
        description,
        studentEmail: localStorage.getItem("studentEmail")
      }),
    })

    const data = await res.json() // ✅ always parse once

    if (res.ok) {
      alert("Complaint Submitted Successfully")
      setTitle("")
      setCategory("")
      setDescription("")
    } else {
      alert(data.message || "Error submitting complaint")
    }

  } catch (error) {
    console.log("SUBMIT ERROR:", error)
    alert("Something went wrong")
  }
}


return(

<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white flex items-center justify-center px-6">

<div className="w-full max-w-5xl grid md:grid-cols-2 bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">

{/* LEFT INFO SECTION */}

<div className="p-10 flex flex-col justify-center bg-gradient-to-br from-indigo-600 to-purple-600">

<h1 className="text-4xl font-bold mb-4">
Submit Complaint
</h1>

<p className="text-indigo-100 mb-6">
Facing any issue in college? Submit your complaint here and track the resolution process easily through the portal.
</p>

<ul className="space-y-2 text-indigo-100">

<li>✔ Academic Issues</li>
<li>✔ Hostel Problems</li>
<li>✔ Transport Complaints</li>
<li>✔ Technical Issues</li>

</ul>

<Link href="/dashboard">

<button className="mt-8 border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-indigo-600 transition">
Back to Dashboard
</button>

</Link>

</div>

{/* FORM SECTION */}

<div className="p-10">

<h2 className="text-3xl font-bold text-indigo-400 mb-6">
Complaint Form
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="text"
placeholder="Complaint Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
required
className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600 focus:border-indigo-500 outline-none"
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
required
className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600 focus:border-indigo-500 outline-none"
>

<option value="">Select Category</option>
<option value="Academic">Academic</option>
<option value="Maintenance">Maintenance</option>
<option value="Hostel">Hostel</option>
<option value="Transport">Transport</option>
<option value="Technical">Technical</option>

</select>

<textarea
placeholder="Describe your issue in detail (Max 1000 words)"
value={description}
onChange={(e)=>{

const words = e.target.value.trim().split(/\s+/)

if(words.length <= 1000){
setDescription(e.target.value)
}else{
alert("Maximum 1000 words allowed")
}

}}
required
className="w-full p-3 rounded-lg bg-slate-800 border border-slate-600 h-32 focus:border-indigo-500 outline-none"
/>


<button
type="submit"
className="w-full bg-indigo-600 p-3 rounded-lg hover:bg-indigo-700 transition font-semibold"
>

Submit Complaint

</button>

</form>

<p className="text-gray-400 text-sm mt-6 text-center">
Your complaint will be reviewed by the administration team.
</p>

</div>

</div>

</div>

)

}

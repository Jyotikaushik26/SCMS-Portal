"use client"

import { useEffect, useState } from "react"



export default function MyComplaints(){

const [complaints,setComplaints] = useState([])
const [search,setSearch] = useState("")

useEffect(()=>{

const fetchComplaints = async()=>{

const email = localStorage.getItem("studentEmail")

const res = await fetch(`/api/my-complaints?email=${email}`)

const data = await res.json()

setComplaints(data)

}

fetchComplaints()

},[])

const filteredComplaints = complaints.filter((c:any)=>
c.title.toLowerCase().includes(search.toLowerCase())
)

return(

<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white p-10">

<h1 className="text-4xl font-bold text-indigo-400 mb-6">
My Complaints
</h1>

{/* Search */}

<input
type="text"
placeholder="Search complaints..."
className="w-full md:w-96 p-3 mb-10 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>


<div className="space-y-6">

{filteredComplaints.map((c:any)=>{

const date = new Date(c.createdAt).toLocaleDateString()
const time = new Date(c.createdAt).toLocaleTimeString()

return(

<div
key={c._id}
className="bg-slate-800/80 backdrop-blur-lg border border-slate-700 p-6 rounded-2xl shadow-xl hover:scale-[1.01] transition"
>

{/* Title + Status */}

<div className="flex justify-between items-center mb-2">

<h2 className="text-xl font-semibold text-indigo-300">
{c.title}
</h2>

<span className={`px-3 py-1 rounded-full text-sm font-semibold
${c.status==="Pending" ? "bg-yellow-500/20 text-yellow-400" :
"bg-green-500/20 text-green-400"}
`}>

{c.status}

</span>

</div>

{/* Complaint ID */}

<p className="text-xs text-gray-400 mb-3">
Complaint ID : {c._id}
</p>

{/* Category */}

<span className="bg-indigo-600/20 text-indigo-300 px-3 py-1 rounded-full text-sm">
{c.category}
</span>

{/* Description */}

<p className="text-gray-300 mt-4 mb-6 leading-relaxed">
{c.description}
</p>

{/* Timeline */}

<div className="flex items-center gap-4 mb-4 text-sm">

<div className="flex items-center gap-2">
<span className="w-3 h-3 bg-green-400 rounded-full"></span>
Submitted
</div>

<div className="h-0.5 w-10 bg-gray-500"></div>

<div className="flex items-center gap-2">
<span className={`w-3 h-3 rounded-full ${
c.status==="Pending" ? "bg-gray-400" : "bg-yellow-400"
}`}></span>
In Progress
</div>

<div className="h-0.5 w-10 bg-gray-500"></div>

<div className="flex items-center gap-2">
<span className={`w-3 h-3 rounded-full ${
c.status==="Resolved" ? "bg-green-400" : "bg-gray-400"
}`}></span>
Resolved
</div>

</div>

{/* Date */}

<div className="flex justify-between text-sm text-gray-400 border-t border-slate-700 pt-3">

<p>
📅 {date}
</p>

<p>
⏰ {time}
</p>

</div>

</div>

)

})}

{filteredComplaints.length===0 &&(

<p className="text-gray-400">
No complaints found.
</p>

)}

</div>

</div>

)

}

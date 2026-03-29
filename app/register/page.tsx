"use client";

import { useState } from "react";

export default function RegisterPage(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleRegister = async (e:any)=>{
e.preventDefault()

const res = await fetch("/api/auth/register",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,password})
})

const data = await res.json()

if(res.ok){
alert("Registration Successful")
window.location.href="/login"
}else{
alert(data.message)
}

}

return(

<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 text-white">

<div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-xl w-[380px] shadow-xl">

<h1 className="text-3xl font-bold text-center mb-2 text-indigo-400">
Student Registration
</h1>

<p className="text-center text-sm text-gray-300 mb-6">
Create your student account to submit complaints and track their status easily.
</p>

<form onSubmit={handleRegister} className="flex flex-col gap-4">

<input
type="text"
placeholder="Enter Full Name"
className="p-3 rounded bg-white/10 border border-gray-400 text-white placeholder-gray-300"
onChange={(e)=>setName(e.target.value)}
required
/>

<input
type="email"
placeholder="Enter College Email"
className="p-3 rounded bg-white/10 border border-gray-400 text-white placeholder-gray-300"
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Create Password"
className="p-3 rounded bg-white/10 border border-gray-400 text-white placeholder-gray-300"
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button className="bg-indigo-600 hover:bg-indigo-700 transition p-3 rounded font-semibold">
Register
</button>

</form>

<p className="text-xs text-center text-gray-400 mt-5">
Already have an account? Login using your email and password.
</p>

</div>
</div>

)
}

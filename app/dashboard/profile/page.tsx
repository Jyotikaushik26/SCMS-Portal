"use client"

import { useState,useEffect } from "react"
import { useRouter } from "next/navigation"

export default function ProfilePage(){

const router = useRouter()

const [name,setName] = useState("")
const [bio,setBio] = useState("")
const [avatar,setAvatar] = useState<File | null>(null)

const [email, setEmail] = useState<string | null>(null)

useEffect(() => {
  const storedEmail = localStorage.getItem("studentEmail")

  if (!storedEmail) {
    console.log("Email missing in localStorage ❌")
    return
  }

  setEmail(storedEmail)
}, [])


useEffect(()=>{

 if(!email) return

fetch(`/api/profile?email=${email}`)
.then(res=>res.json())
.then(data=>{

    console.log("PROFILE DATA:", data) 

if(data){
setName(data.name || "")
setBio(data.bio || "")
}

})

},[email])

const saveProfile = async(e:any)=>{

e.preventDefault()

const formData = new FormData()

formData.append("name",name)
formData.append("email", email || "")


formData.append("bio",bio)

if(avatar){
formData.append("avatar",avatar)
}

await fetch("/api/profile",{
method:"POST",
body:formData
})

router.push("/dashboard")

}

return(

<div className="min-h-screen bg-slate-900 text-white p-10">

<h1 className="text-3xl font-bold mb-6">
Edit Profile
</h1>

<form
onSubmit={saveProfile}
className="bg-slate-800 p-6 rounded-xl max-w-lg space-y-4"
>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full p-3 rounded bg-slate-700"
/>

<input
type="text"
value={email || ""}
disabled
className="w-full p-3 rounded bg-slate-700 text-gray-400"
/>

<textarea
placeholder="Write about yourself"
value={bio}
onChange={(e)=>setBio(e.target.value)}
className="w-full p-3 rounded bg-slate-700"
/>

<input
type="file"
accept="image/*"
onChange={(e)=>{

const files = e.target.files    

if(files && files.length > 0){
setAvatar(files[0])
}

}}
className="w-full text-sm"
/>

<button className="bg-indigo-600 px-6 py-2 rounded-lg">
Save Profile
</button>

</form>

</div>

)

}

import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Complaint from "@/models/Complaint"

/*export async function GET(req: Request) {

try {

await connectDB()

const { searchParams } = new URL(req.url)

const email = searchParams.get("email")

if(!email){
return NextResponse.json([], { status: 200 })
}

const complaints = await Complaint.find({studentEmail: email}).sort({ createdAt: -1 })

return NextResponse.json(complaints)

}

catch(error){

console.log("MY COMPLAINTS ERROR:", error)

return NextResponse.json(
{ message:"Server error" },
{ status:500 }
)

}

}*/
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const email = searchParams.get("email")

    if (!email) {
      return Response.json({ message: "Email missing" }, { status: 400 })
    }

    await connectDB()

    const complaints = await Complaint.find({
      studentEmail: email   // 🔥 MAIN FIX
    })

    return Response.json(complaints)

  } catch (err) {
    return Response.json({ message: "Error" }, { status: 500 })
  }
}

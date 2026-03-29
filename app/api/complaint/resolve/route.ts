import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Complaint from "@/models/Complaint"

export async function POST(req:Request){

await connectDB()

const {id} = await req.json()

await Complaint.findByIdAndUpdate(id,{
status:"Resolved"
})

return NextResponse.json({
message:"Complaint Resolved"
})

}

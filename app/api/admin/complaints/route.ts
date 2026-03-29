import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Complaint from "@/models/Complaint"

export async function GET() {
  try {
    await connectDB()

    const complaints = await Complaint.find().sort({ createdAt: -1 })

    return NextResponse.json(complaints)
  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 500 })
  }
}
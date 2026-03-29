import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Complaint from "@/models/Complaint"

export async function POST(req: Request) {

  try {
    await connectDB()

    const body = await req.json()

    const { title, category, description, studentEmail } = body

    if (!studentEmail) {
      return NextResponse.json({ error: "Email missing" }, { status: 400 })
    }

    const newComplaint = await Complaint.create({
      title,
      category,
      description,
      studentEmail   // 🔥 MUST
    })

    return NextResponse.json(newComplaint)

  } catch (error) {
    console.log("COMPLAINT ERROR:", error)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}

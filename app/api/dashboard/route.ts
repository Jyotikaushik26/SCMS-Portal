import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Complaint from "@/models/Complaint"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const email = searchParams.get("email")

    if (!email) {
      return Response.json({ message: "Email missing" }, { status: 400 })
    }

    await connectDB()

    const total = await Complaint.countDocuments({
      studentEmail: email
    })

    const pending = await Complaint.countDocuments({
      studentEmail: email,
      status: "Pending"
    })

    const resolved = await Complaint.countDocuments({
      studentEmail: email,
      status: "Resolved"
    })

    return Response.json({
      total,
      pending,
      resolved
    })

  } catch (err) {
    return Response.json({ message: "Error" }, { status: 500 })
  }
}

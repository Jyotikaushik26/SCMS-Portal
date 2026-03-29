import Profile from "@/models/Profile"
import connectDB from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET() {
  await connectDB()

  const users = await Profile.find()

  return NextResponse.json(users)
}
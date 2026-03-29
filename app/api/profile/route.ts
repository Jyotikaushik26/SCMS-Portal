import { NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import Profile from "@/models/Profile"
import cloudinary from "@/lib/cloudinary"

export async function GET(req: Request) {

  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const email = searchParams.get("email")

    console.log("GET EMAIL:", email)

    if (!email) {
      return Response.json({ error: "Email required" }, { status: 400 })
    }

    let profile = await Profile.findOne({ email })

    // 🔥 AUTO CREATE PROFILE (MAIN FIX)
    if (!profile) {
      profile = await Profile.create({
        name: "Student",
        email,
        bio: "",
        avatar: "/default-avatar.png"
      })
    }

    return NextResponse.json(profile)

  } catch (error) {
    console.log("PROFILE GET ERROR:", error)
    return NextResponse.json({ message: "Server error" }, { status: 500 })
  }
}


export async function POST(req: Request) {

  try {
    await connectDB()

    const formData = await req.formData()

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const bio = formData.get("bio") as string
    const file = formData.get("avatar") as File

    if (!email) {
      return NextResponse.json({ message: "Email missing" }, { status: 400 })
    }

    let imageUrl = ""

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)

      const upload = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "profiles" },
          (err, result) => {
            if (err) reject(err)
            else resolve(result)
          }
        ).end(buffer)
      }) as any

      imageUrl = upload.secure_url
    }

    // 🔥 MAIN FIX (UPSERT)
    const updatedProfile = await Profile.findOneAndUpdate(
      { email },   // match by email
      {
        name,
        email,
        bio,
        ...(imageUrl && { avatar: imageUrl })
      },
      {
        new: true,
        upsert: true   // 🔥 अगर नहीं है तो create
      }
    )

    return NextResponse.json(updatedProfile)

  } catch (error) {
    console.log("PROFILE POST ERROR:", error)
    return NextResponse.json({ message: "Server error" }, { status: 500 })
  }
}

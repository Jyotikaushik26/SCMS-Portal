import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";

export async function POST(req: Request) {
  await connectDB();

  const { name, email, password, collegeId } = await req.json();

  const existing = await Student.findOne({ email });

  if (existing) {
    return NextResponse.json({ message: "User already exists" }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await Student.create({
    name,
    email,
    password: hashed,
    collegeId
  });

  return NextResponse.json(user);
}

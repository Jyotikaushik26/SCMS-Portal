import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";

export async function POST(req: Request) {
  await connectDB();

  const { email, password } = await req.json();

  const user = await Student.findOne({ email });

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return NextResponse.json({ message: "Invalid password" }, { status: 401 });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET as string
  );

  return NextResponse.json({ token });
}

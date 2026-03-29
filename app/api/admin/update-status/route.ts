import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Complaint from "@/models/Complaint";

export async function PUT(req: Request) {
  try {
    const { id, status } = await req.json();

    await connectDB();

    await Complaint.findByIdAndUpdate(id, { status });

    return NextResponse.json({ message: "Updated" });
  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}
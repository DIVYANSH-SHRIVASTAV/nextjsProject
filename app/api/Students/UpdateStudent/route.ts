import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { updateStudent } from "../../../lib/controllers/studentControllers";

export async function PUT(req: Request) {
  try {
    await connectDB();
    const { id, ...data } = await req.json();
    const student = await updateStudent(id, data);
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });
    return NextResponse.json(student);
  } catch (err: any) {
    console.error("Error updating student:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { addStudent } from "../../../lib/controllers/studentControllers";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const student = await addStudent(body);
    return NextResponse.json(student, { status: 201 });
  } catch (err: any) {
    console.error("Error adding student:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
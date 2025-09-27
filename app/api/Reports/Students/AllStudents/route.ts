import { NextResponse } from "next/server";
import {connectDB} from "../../../../lib/db";
import { getAllStudents } from "../../../../lib/controllers/studentReportController";

export async function GET() {
  try {
    await connectDB();
    const students = await getAllStudents();
    return NextResponse.json(students);
  } catch (err: any) {
    console.error("AllStudents API error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

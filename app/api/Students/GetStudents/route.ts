import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { getStudents } from "../../../lib/controllers/studentControllers";

export async function GET() {
  try {
    await connectDB();
    const students = await getStudents();
    return NextResponse.json(students);
  } catch (err: any) {
    console.error("Error fetching students:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
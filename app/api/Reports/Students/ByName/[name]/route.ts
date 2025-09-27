import { NextResponse } from "next/server";
import {connectDB} from "../../../../../lib/db";
import { getStudentsByName } from "../../../../../lib/controllers/studentReportController";

export async function GET(req: Request, { params }: { params: { name: string } }) {
  try {
    await connectDB();
    const students = await getStudentsByName(params.name);
    return NextResponse.json(students, { status: 200 });
  } catch (err: any) {
    console.error("Name report error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
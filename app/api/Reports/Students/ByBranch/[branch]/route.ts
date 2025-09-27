import { NextResponse } from "next/server";
import {connectDB} from "../../../../../lib/db";
import { getStudentsByBranch } from "../../../../../lib/controllers/studentReportController";

export async function GET(req: Request, { params }: { params: { branch: string } }) {
  try {
    await connectDB();
    const students = await getStudentsByBranch(params.branch);
    return NextResponse.json(students, { status: 200 });
  } catch (err: any) {
    console.error("Branch report error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
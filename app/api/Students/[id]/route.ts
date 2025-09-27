import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { deleteStudent } from "../../../lib/controllers/studentControllers";

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await deleteStudent(params.id);
    if (!deleted) return NextResponse.json({ error: "Student not found" }, { status: 404 });
    return NextResponse.json(deleted);
  } catch (err: any) {
    console.error("Error deleting student:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
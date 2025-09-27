import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { deletePublication } from "../../../lib/controllers/publicationControllers";

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await deletePublication(params.id);
    if (!deleted) return NextResponse.json({ message: "Publication not found" }, { status: 404 });
    return NextResponse.json(deleted);
  } catch (error: any) {
    return NextResponse.json({ message: "Error deleting publication", error: error.message }, { status: 500 });
  }
}
import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { deleteBranch } from "../../../lib/controllers/branchControllers";

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const deleted = await deleteBranch(params.id);
    if (!deleted) return NextResponse.json({ message: "Branch not found" }, { status: 404 });
    return NextResponse.json(deleted);
  } catch (error: any) {
    return NextResponse.json({ message: "Error deleting branch", error: error.message }, { status: 500 });
  }
}
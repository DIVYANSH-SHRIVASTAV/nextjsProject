import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { updateBranch } from "../../../lib/controllers/branchControllers";

export async function PUT(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { id, ...data } = body;
    const updated = await updateBranch(id, data);
    if (!updated) return NextResponse.json({ message: "Branch not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ message: "Error updating branch", error: error.message }, { status: 500 });
  }
}
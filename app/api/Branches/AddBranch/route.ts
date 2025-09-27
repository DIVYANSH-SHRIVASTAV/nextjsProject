import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { addBranch } from "../../../lib/controllers/branchControllers";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const branch = await addBranch(body);
    return NextResponse.json(branch, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: "Error adding branch", error: error.message }, { status: 500 });
  }
}
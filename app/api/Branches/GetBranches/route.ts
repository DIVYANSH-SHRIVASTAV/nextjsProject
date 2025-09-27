import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { getBranches } from "../../../lib/controllers/branchControllers";

export async function GET() {
  try {
    await connectDB();
    const branches = await getBranches();
    return NextResponse.json(branches);
  } catch (error: any) {
    return NextResponse.json({ message: "Error fetching branches", error: error.message }, { status: 500 });
  }
}
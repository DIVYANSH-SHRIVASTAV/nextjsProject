import { NextResponse } from "next/server";
import {connectDB}from "../../../../lib/db";
import { getBooksByBranch } from "../../../../lib/controllers/reportControllers";

export async function GET(req: Request, { params }: { params: { branchId: string } }) {
  try {
    await connectDB();
    const books = await getBooksByBranch(params.branchId);
    return NextResponse.json(books, { status: 200 });
  } catch (err: any) {
    console.error("Branch report error:", err);
    return NextResponse.json({ error: err.message || "Error fetching branch report" }, { status: 500 });
  }
}
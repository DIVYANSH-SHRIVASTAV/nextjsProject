import { NextResponse } from "next/server";
import {connectDB} from "../../../../lib/db";
import { getBooksByPublication } from "../../../../lib/controllers/reportControllers";

export async function GET(req: Request, { params }: { params: { pubId: string } }) {
  try {
    await connectDB();
    const books = await getBooksByPublication(params.pubId);
    return NextResponse.json(books, { status: 200 });
  } catch (err: any) {
    console.error("Publication report error:", err);
    return NextResponse.json({ error: err.message || "Error fetching publication report" }, { status: 500 });
  }
}
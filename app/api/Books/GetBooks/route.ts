import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { getBooks } from "../../../lib/controllers/bookControllers";

export async function GET() {
  try {
    await connectDB();
    const books = await getBooks();
    return NextResponse.json(books);
  } catch (error: any) {
    return NextResponse.json({ message: "Error fetching books", error: error.message }, { status: 500 });
  }
}
import { NextResponse } from "next/server";
import {connectDB }from "../../../lib/db";
import { addBook } from "../../../lib/controllers/bookControllers";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    // sanitize numbers
    body.price = Number(body.price);
    body.quantity = Number(body.quantity);

    if (!body.name || !body.author || !body.publication || !body.branch) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const book = await addBook(body);
    return NextResponse.json(book, { status: 201 });
  } catch (err: any) {
    console.error("🔥 AddBook server error:", err); // full error in server log
    return NextResponse.json(
      { error: err.message || "Unknown server error" },
      { status: 500 }
    );
  }
}
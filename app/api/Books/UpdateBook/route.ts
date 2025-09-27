import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { updateBook } from "../../../lib/controllers/bookControllers";

export async function PUT(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const { id, name, author, publication, branch, price, quantity, details } = body;

    // 🛡️ Validate required fields
    if (!id) {
      return NextResponse.json({ error: "Book ID is required" }, { status: 400 });
    }
    if (!name || !author || !publication || !branch) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 🧹 Ensure numeric fields are numbers
    const payload = {
      name,
      author,
      publication,
      branch,
      details: details || "",
      price: Number(price) || 0,
      quantity: Number(quantity) || 0,
    };

    const updated = await updateBook(id, payload);
    if (!updated) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    // ✅ Success
    return NextResponse.json(updated, { status: 200 });
  } catch (err: any) {
    console.error("🔥 UpdateBook server error:", err); // Full error logs on server
    return NextResponse.json(
      { error: err.message || "Unknown server error" },
      { status: 500 }
    );
  }
}
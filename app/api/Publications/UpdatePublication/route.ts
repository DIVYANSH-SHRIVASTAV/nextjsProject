import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { updatePublication } from "../../../lib/controllers/publicationControllers";

export async function PUT(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { id, ...data } = body;
    const updated = await updatePublication(id, data);
    if (!updated) return NextResponse.json({ message: "Publication not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ message: "Error updating publication", error: error.message }, { status: 500 });
  }
}
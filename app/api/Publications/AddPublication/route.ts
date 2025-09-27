import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { addPublication } from "../../../lib/controllers/publicationControllers";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const pub = await addPublication(body);
    return NextResponse.json(pub, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: "Error adding publication", error: error.message }, { status: 500 });
  }
}
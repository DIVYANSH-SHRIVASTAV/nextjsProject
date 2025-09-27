import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/db";
import { getPublications } from "../../../lib/controllers/publicationControllers";

export async function GET() {
  try {
    await connectDB();
    const pubs = await getPublications();
    return NextResponse.json(pubs);
  } catch (error: any) {
    return NextResponse.json({ message: "Error fetching publications", error: error.message }, { status: 500 });
  }
}
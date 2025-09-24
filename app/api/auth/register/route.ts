import { NextResponse } from "next/server";
import { registerUser } from "../../../lib/auth/controllers/authControllers";

export async function POST(req: Request) {
  try {
    const { name, mobile, email, password } = await req.json();
    const user = await registerUser(name, mobile, email, password);
    return NextResponse.json({ user }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
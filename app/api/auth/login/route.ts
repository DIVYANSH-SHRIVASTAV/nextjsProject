import { NextResponse } from "next/server";
import { loginUser } from "../../../lib/auth/controllers/authControllers";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const data = await loginUser(email, password);
    return NextResponse.json(data, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
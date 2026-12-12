import { NextResponse } from "next/server";
import { isEmail } from "@/lib/validators";

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }
  if (!b?.name?.trim() || !isEmail(b?.email) || !b?.message?.trim()) {
    return NextResponse.json({ ok: false, message: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }
  // TODO: send with Resend or Nodemailer here.
  console.log("Contact message:", b);
  return NextResponse.json({ ok: true, message: "Message sent. We will reply soon." });
}
import { NextResponse } from "next/server";
import { isEmail } from "@/lib/validators";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  if (!isEmail(body?.email)) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }

  // TODO: save body.email to Mailchimp, Resend, Brevo or your database here.
  console.log("Newsletter signup:", body.email.trim());

  return NextResponse.json({ ok: true, message: "You are on the list. Check your inbox to confirm." });
}
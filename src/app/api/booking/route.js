import { NextResponse } from "next/server";
import { validateBooking } from "@/lib/validators";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const errors = validateBooking(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Please fix the highlighted fields.", errors }, { status: 400 });
  }

  // TODO: send an email (Resend, Nodemailer) or save to a database here.
  console.log("Booking request:", body);

  return NextResponse.json({
    ok: true,
    message: `Thanks ${body.name.trim()}. We have your request for ${body.guests} on ${body.date} at ${body.time} and will confirm shortly.`,
  });
}
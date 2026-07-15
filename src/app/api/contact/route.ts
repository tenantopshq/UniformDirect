import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import { sendMail, contactInternalEmail, acknowledgementEmail } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  if (isRateLimited(`contact:${ip}`)) {
    return NextResponse.json(
      { message: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "Please check the form and try again." },
      { status: 400 }
    );
  }

  // Honeypot: if filled, silently accept without sending mail.
  if (parsed.data.company) {
    return NextResponse.json({ message: "Thank you." }, { status: 200 });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (!toEmail) {
    console.warn(
      "[UniformDirect] CONTACT_TO_EMAIL is not set. Add it to your .env.local file."
    );
  }

  const internal = contactInternalEmail(parsed.data);
  const ack = acknowledgementEmail(parsed.data.name, "contact");

  await Promise.all([
    sendMail({ to: toEmail || "hello@getuniformdirect.com", subject: internal.subject, html: internal.html }),
    sendMail({ to: parsed.data.email, subject: ack.subject, html: ack.html }),
  ]);

  return NextResponse.json({ message: "Message sent." }, { status: 200 });
}

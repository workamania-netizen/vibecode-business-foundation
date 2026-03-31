import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizeField } from "@/lib/sanitize";
import businessConfig from "@/config/business";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  honeypot: string;
}

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  // Rate limit check
  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: `You've sent too many messages. Please try again in ${retryAfterSeconds} seconds.` },
      { status: 429 }
    );
  }

  // Parse body
  let body: ContactFormData;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "We couldn't read your message. Please try again." },
      { status: 400 }
    );
  }

  // Honeypot — if filled, it's a bot
  if (body.honeypot) {
    // Return success to not tip off the bot
    return NextResponse.json({ success: true });
  }

  // Sanitize all fields
  const name = sanitizeField(body.name ?? "", 200);
  const email = sanitizeField(body.email ?? "", 320);
  const phone = sanitizeField(body.phone ?? "", 30);
  const service = sanitizeField(body.service ?? "", 200);
  const message = sanitizeField(body.message ?? "", 2000);

  // Server-side validation with plain English messages
  const errors: Record<string, string> = {};

  if (!name) {
    errors.name = "Please enter your name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!validateEmail(email)) {
    errors.email = "That doesn't look like a valid email address. Please check and try again.";
  }

  if (!message) {
    errors.message = "Please enter a message so we know how to help you.";
  } else if (message.length < 10) {
    errors.message = "Please tell us a bit more about what you need — a short sentence is fine.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // Build the email
  const subject = `${businessConfig.contactForm.subjectPrefix} New message from ${name}`;
  const htmlBody = `
    <h2>New Contact Form Submission</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Name</td><td style="padding:8px;border-bottom:1px solid #eee;">${name}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;">${email}</td></tr>
      ${phone ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Phone</td><td style="padding:8px;border-bottom:1px solid #eee;">${phone}</td></tr>` : ""}
      ${service ? `<tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Service</td><td style="padding:8px;border-bottom:1px solid #eee;">${service}</td></tr>` : ""}
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Message</td><td style="padding:8px;border-bottom:1px solid #eee;">${message}</td></tr>
    </table>
  `.trim();

  const recipient =
    process.env.CONTACT_EMAIL || businessConfig.contactForm.recipientEmail;

  // Send via Resend if API key is set, otherwise log to console
  if (process.env.RESEND_API_KEY) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: `${businessConfig.name} Website <onboarding@resend.dev>`,
          to: [recipient],
          reply_to: email,
          subject,
          html: htmlBody,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error("Resend API error:", errorData);
        return NextResponse.json(
          { error: "We had trouble sending your message. Please try calling us instead." },
          { status: 500 }
        );
      }
    } catch (err) {
      console.error("Failed to send email:", err);
      return NextResponse.json(
        { error: "We had trouble sending your message. Please try calling us instead." },
        { status: 500 }
      );
    }
  } else {
    console.log("---------------------------------------------------");
    console.log("CONTACT FORM SUBMISSION (no RESEND_API_KEY set)");
    console.log("---------------------------------------------------");
    console.log(`Name:    ${name}`);
    console.log(`Email:   ${email}`);
    console.log(`Phone:   ${phone || "(not provided)"}`);
    console.log(`Service: ${service || "(not specified)"}`);
    console.log(`Message: ${message}`);
    console.log("---------------------------------------------------");
  }

  return NextResponse.json({ success: true });
}

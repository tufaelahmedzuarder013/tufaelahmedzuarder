import { NextResponse } from "next/server";
import { contactSchema } from "@/features/contact/schemas/contact.schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { name, email, projectType, budget, timeline, message } = parsed.data;

    // Forward validated inquiry to FormSubmit without logging sensitive PII
    const upstreamRes = await fetch("https://formsubmit.co/ajax/tufaela012@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New Inquiry from ${name}`,
        _template: "table",
        _captcha: "false",
        Name: name,
        Email: email,
        "Project Type": projectType || "General",
        Budget: budget || "Not specified",
        Timeline: timeline || "Flexible",
        Message: message,
      }),
    });

    if (!upstreamRes.ok) {
      return NextResponse.json(
        { error: "Unable to deliver inquiry right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Inquiry received successfully" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}

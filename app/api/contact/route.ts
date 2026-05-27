import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name: string;
  email: string;
  interests: string[];
  budget: string;
  message: string;
};

const resendKey = process.env.RESEND_API_KEY;
const resendFrom = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const contactTo = process.env.CONTACT_TO_EMAIL || "inzaid.contact.us@gmail.com";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";
    const interests = Array.isArray(body.interests)
      ? body.interests.filter(Boolean)
      : [];
    const budget = body.budget?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 }
      );
    }

    if (!resendKey) {
      console.warn("[contact] RESEND_API_KEY is not configured", {
        name,
        email,
        interests,
        budget,
      });
      return NextResponse.json({ success: true, simulated: true });
    }

    const resend = new Resend(resendKey);
    const interestText = interests.length ? interests.join(", ") : "Not specified";
    const budgetText = budget || "Not specified";

    const html = `
      <h2>New Project Inquiry</h2>
      <p><strong>Name / Company:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Interests:</strong> ${interestText}</p>
      <p><strong>Budget:</strong> ${budgetText}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br/>")}</p>
    `;

    const result = await resend.emails.send({
      from: resendFrom,
      to: contactTo,
      replyTo: email,
      subject: "New Project Inquiry",
      html,
    });

    if (result.error) {
      return NextResponse.json(
        {
          success: false,
          error: "Email provider error",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] Unexpected error", error);
    return NextResponse.json(
      {
        success: false,
        error: "Server error",
      },
      { status: 500 }
    );
  }
}

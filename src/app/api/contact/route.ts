import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

interface ContactPayload {
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  vertical: string;
  budgetRange?: string;
  details: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    const fullName = body.fullName?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const vertical = body.vertical?.trim() || "general";
    const company = body.company?.trim() || "Not specified";
    const budgetRange = body.budgetRange?.trim() || "To be scoped";
    const details = body.details?.trim() || "";

    if (!fullName || !phone || !details) {
      return NextResponse.json(
        { error: "Please provide your name, phone/WhatsApp number, and project details." },
        { status: 400 }
      );
    }

    // Optional Resend email integration (activates automatically once RESEND_API_KEY is added in .env.local)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `${siteConfig.shortName} Website <onboarding@resend.dev>`,
          to: [siteConfig.email],
          reply_to: email || undefined,
          subject: `[ICL Lead] ${vertical.toUpperCase()} — ${fullName} (${company})`,
          text: [
            `New Project Inquiry via ${siteConfig.domain}`,
            `----------------------------------------`,
            `Name: ${fullName}`,
            `Company: ${company}`,
            `Phone / WhatsApp: ${phone}`,
            `Email: ${email || "Not provided"}`,
            `Vertical: ${vertical}`,
            `Estimated Budget: ${budgetRange}`,
            ``,
            `Project Scope:`,
            details,
          ].join("\n"),
        }),
      });

      if (!emailRes.ok) {
        console.error("Resend delivery warning:", await emailRes.text());
      }
    } else {
      console.info("[ICL Lead Captured - Local Mode]:", {
        fullName,
        company,
        phone,
        email,
        vertical,
        budgetRange,
        details,
      });
    }

    return NextResponse.json({
      ok: true,
      referenceId: `ICL-${Date.now().toString().slice(-6)}`,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Unable to process request right now. Please try WhatsApp below." },
      { status: 500 }
    );
  }
}
import { NextResponse } from "next/server";
import type { AdmissionsEnquiryPayload } from "@/lib/admissions-content";
import { admissionsEnquiry } from "@/lib/admissions-content";
import { buildTableEmail, sendSiteEmail } from "@/lib/mail";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s-]{7,18}$/;

function sanitize(value: unknown, max = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function validate(body: Record<string, unknown>): AdmissionsEnquiryPayload | string {
  const name = sanitize(body.name, 120);
  const phone = sanitize(body.phone, 30);
  const email = sanitize(body.email, 160).toLowerCase();
  const academicYear = sanitize(body.academicYear, 20);
  const programme = sanitize(body.programme, 160);
  const enquiryType = sanitize(body.enquiryType, 40);
  const message = sanitize(body.message, 2000);
  const consent = body.consent === true;

  if (!name) return "Full name is required.";
  if (!phone || !PHONE_RE.test(phone)) return "A valid mobile number is required.";
  if (!email || !EMAIL_RE.test(email)) return "A valid email is required.";
  if (academicYear !== admissionsEnquiry.form.academicYear) return "Select the academic year.";
  if (!admissionsEnquiry.form.programmes.includes(programme)) return "Select a programme of interest.";
  if (!admissionsEnquiry.form.enquiryTypes.includes(enquiryType)) return "Select an enquiry type.";
  if (!consent) return "Consent is required before sending an enquiry.";

  return { name, phone, email, academicYear, programme, enquiryType, message };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const parsed = validate(body);
    if (typeof parsed === "string") {
      return NextResponse.json({ ok: false, error: parsed }, { status: 400 });
    }

    const { html, text } = buildTableEmail(
      "New SBIST Admission Enquiry",
      "Submitted via the admissions enquiry page. This enquiry is not an application.",
      [
        ["Name", parsed.name],
        ["Mobile", parsed.phone],
        ["Email", parsed.email],
        ["Academic year", parsed.academicYear],
        ["Programme", parsed.programme],
        ["Enquiry type", parsed.enquiryType],
        ["Message", parsed.message || "-"],
      ],
    );

    await sendSiteEmail({
      to: process.env.ADMISSION_TO_EMAIL || "admission@sbist.edu.in",
      subject: `Admission Enquiry - ${parsed.name} - ${parsed.programme}`,
      html,
      text,
      replyTo: parsed.email,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admissions-enquiry]", error);
    return NextResponse.json(
      { ok: false, error: admissionsEnquiry.form.errorMessage },
      { status: 500 },
    );
  }
}

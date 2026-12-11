import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { adminRecipients, emailShell, getTransporter, isEmailConfigured, mailFrom } from "@/lib/email";
import { clientIp, jsonError, rateLimit, readJson, serverError } from "@/lib/http";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { adminNotification, clientConfirmation } from "@/lib/inquiry-email";
import Inquiry from "@/lib/models/Inquiry";
import { connectDB } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOCATIONS = ["Dallas", "Houston", "Telehealth"];

/** GET /api/inquiries — admin only (contains client PII). */
export async function GET(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const docs = await Inquiry.find({}).sort({ created_at: -1 }).lean();
    const inquiries = docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      email: d.email,
      phone: d.phone,
      location: d.location,
      service: d.service || "",
      message: d.message,
      locale: d.locale || "en",
      status: d.status || "new",
      read: Boolean(d.read),
      created_at: new Date(d.created_at).toISOString(),
    }));
    return NextResponse.json({ inquiries });
  } catch (error) {
    return serverError("inquiries:list", error);
  }
}

/** POST /api/inquiries — public contact form. */
export async function POST(req: Request) {
  if (!rateLimit(`inquiry:${clientIp(req)}`, 5, 10 * 60_000)) {
    return jsonError("Too many submissions. Please try again shortly.", 429);
  }

  const body = await readJson<Record<string, unknown>>(req);
  if (!body) return jsonError("Invalid request.");

  // Honeypot: real users never fill the hidden "company" field.
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const data = {
    name: s(body.name, 120),
    email: s(body.email, 200).toLowerCase(),
    phone: s(body.phone, 40),
    location: s(body.location, 60),
    service: s(body.service, 80),
    message: s(body.message, 5000),
    locale: (isLocale(s(body.locale, 5)) ? s(body.locale, 5) : "en") as Locale,
  };

  const fields: Record<string, string> = {};
  if (data.name.length < 2) fields.name = "required";
  if (!EMAIL_RE.test(data.email)) fields.email = "invalid";
  if (data.phone.replace(/\D/g, "").length < 7) fields.phone = "invalid";
  if (!LOCATIONS.includes(data.location)) fields.location = "required";
  if (data.message.length < 10) fields.message = "short";
  if (Object.keys(fields).length) return jsonError("Validation failed.", 422, { fields });

  try {
    await connectDB();
    const inquiry = await Inquiry.create(data);

    if (!isEmailConfigured()) {
      console.error("[inquiries] SMTP_USER / SMTP_PASS not set — inquiry saved but no emails sent.");
    } else {
      const transporter = getTransporter();
      const confirmation = clientConfirmation(data.locale, data.name, data.location);
      const results = await Promise.allSettled([
        transporter.sendMail({
          from: mailFrom(),
          to: data.email,
          subject: confirmation.subject,
          html: emailShell(confirmation.title, confirmation.html),
        }),
        transporter.sendMail({
          from: mailFrom("ARIAD Inquiries"),
          to: adminRecipients(),
          replyTo: data.email,
          subject: `New inquiry: ${data.name} (${data.location})`,
          html: emailShell(
            "New inquiry received",
            adminNotification({
              Name: data.name,
              Email: data.email,
              Phone: data.phone,
              Location: data.location,
              Service: data.service,
              Language: data.locale.toUpperCase(),
              Message: data.message,
            }),
          ),
        }),
      ]);
      results.forEach((r) => r.status === "rejected" && console.error("[inquiries] email failed:", r.reason));
    }

    return NextResponse.json({ success: true, id: String(inquiry._id) }, { status: 201 });
  } catch (error) {
    return serverError("inquiries:create", error);
  }
}

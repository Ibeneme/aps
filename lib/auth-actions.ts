import "server-only";
import { randomInt } from "node:crypto";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/lib/models/Admin";
import OTP from "@/lib/models/OTP";
import { isAllowlistedAdminEmail, signAdminToken } from "@/lib/auth";
import { emailShell, getTransporter, isEmailConfigured } from "@/lib/email";
import { clientIp, jsonError, rateLimit, readJson, serverError } from "@/lib/http";

const OTP_TTL_MS = 10 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = { email?: string; password?: string; otp?: string; newPassword?: string };

export async function handleAuthAction(action: string, req: Request) {
  const body = (await readJson<Body>(req)) ?? {};
  const email = (body.email || "").trim().toLowerCase();
  const ip = clientIp(req);

  try {
    switch (action) {
      case "signin": {
        if (!rateLimit(`signin:${ip}`, 10, 10 * 60_000)) return jsonError("Too many attempts. Try again later.", 429);
        if (!email || !body.password) return jsonError("Email and password are required.");
        await connectDB();
        const admin = await Admin.findOne({ email });
        const valid = admin ? await bcrypt.compare(body.password, admin.password) : false;
        if (!admin || !valid) return jsonError("Invalid credentials.", 401);
        const token = signAdminToken({ id: String(admin._id), email: admin.email, role: admin.role || "admin" });
        return NextResponse.json({ success: true, token });
      }

      case "forgot-password": {
        if (!rateLimit(`otp:${ip}`, 5, 15 * 60_000)) return jsonError("Too many requests. Try again later.", 429);
        if (!EMAIL_RE.test(email)) return jsonError("A valid email is required.");
        await connectDB();
        const exists = await Admin.exists({ email });
        // Only real admins (or allowlisted emails) receive codes. The response is
        // identical either way so the endpoint can't be used to enumerate admins.
        if (exists || isAllowlistedAdminEmail(email)) {
          if (!isEmailConfigured()) return jsonError("Email delivery is not configured.", 503);
          const code = String(randomInt(100000, 1000000));
          await OTP.findOneAndUpdate(
            { email },
            { codeHash: await bcrypt.hash(code, 10), attempts: 0, expiresAt: new Date(Date.now() + OTP_TTL_MS) },
            { upsert: true, setDefaultsOnInsert: true },
          );
          await sendOtpEmail(email, code);
        }
        return NextResponse.json({ success: true, message: "If this email is registered, a code has been sent." });
      }

      case "reset-password": {
        if (!rateLimit(`reset:${ip}`, 10, 15 * 60_000)) return jsonError("Too many attempts. Try again later.", 429);
        const code = (body.otp || "").trim();
        const newPassword = body.newPassword || "";
        if (!email || !code || !newPassword) return jsonError("All fields are required.");
        if (newPassword.length < 10) return jsonError("Password must be at least 10 characters.");

        await connectDB();
        const record = await OTP.findOne({ email });
        if (!record || record.expiresAt.getTime() < Date.now()) {
          if (record) await OTP.deleteOne({ email });
          return jsonError("Code is invalid or has expired.", 401);
        }
        if (record.attempts >= MAX_OTP_ATTEMPTS) {
          await OTP.deleteOne({ email });
          return jsonError("Too many incorrect codes. Request a new one.", 429);
        }
        if (!(await bcrypt.compare(code, record.codeHash))) {
          await OTP.updateOne({ email }, { $inc: { attempts: 1 } });
          return jsonError("Code is invalid or has expired.", 401);
        }

        const hashed = await bcrypt.hash(newPassword, 12);
        const admin = await Admin.findOne({ email });
        if (admin) {
          admin.password = hashed;
          await admin.save();
        } else if (isAllowlistedAdminEmail(email)) {
          // First-time provisioning is limited to the ADMIN_EMAILS allowlist.
          await Admin.create({ email, password: hashed, role: "admin" });
        } else {
          return jsonError("Code is invalid or has expired.", 401);
        }
        await OTP.deleteOne({ email });
        return NextResponse.json({ success: true, message: "Password updated. You can sign in now." });
      }

      default:
        return jsonError("Not found", 404);
    }
  } catch (error) {
    return serverError(`auth:${action}`, error);
  }
}

async function sendOtpEmail(email: string, code: string) {
  await getTransporter().sendMail({
    from: `"ARIAD Psychological Services" <${process.env.ZOHO_EMAIL}>`,
    to: email,
    subject: "Your ARIAD admin verification code",
    html: emailShell(
      "Verification code",
      `<p style="margin:0 0 20px;color:#4f5b5d;line-height:1.6">Use this code to reset your admin password. It expires in 10 minutes.</p>
       <p style="margin:0 0 20px;padding:18px;border:1px solid #e1e1da;border-radius:14px;text-align:center;font-size:32px;font-weight:700;letter-spacing:8px;color:#006d77">${code}</p>
       <p style="margin:0;color:#7c8789;font-size:13px">If you didn't request this, you can ignore this email.</p>`,
    ),
  });
}

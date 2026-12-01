import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

export function isEmailConfigured() {
  return Boolean(process.env.ZOHO_EMAIL && process.env.ZOHO_APP_PASSWORD);
}

export function getTransporter(): Transporter {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.zoho.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: {
      user: process.env.ZOHO_EMAIL,
      pass: process.env.ZOHO_APP_PASSWORD?.replace(/\s/g, ""),
    },
  });
  return transporter;
}

export function adminRecipients(): string[] {
  return (process.env.INQUIRY_NOTIFY_EMAILS || "info@ariadpsychservices.com,ariad@ariadpsychservices.com")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
}

/** Flat, shadow-free email shell. */
export function emailShell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f6f6f3;padding:32px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0d1a1b">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center">
<table role="presentation" width="100%" style="max-width:560px;background:#ffffff;border:1px solid #e1e1da;border-radius:20px" cellspacing="0" cellpadding="0">
<tr><td style="padding:28px 32px;border-bottom:1px solid #e1e1da;font-weight:600;letter-spacing:-0.01em">ARIAD Psychological Services</td></tr>
<tr><td style="padding:32px"><h1 style="margin:0 0 16px;font-size:24px;letter-spacing:-0.02em">${title}</h1>${body}</td></tr>
</table></td></tr></table></body></html>`;
}

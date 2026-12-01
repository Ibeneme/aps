import "server-only";
import type { Locale } from "@/lib/i18n/config";
import { escapeHtml } from "@/lib/sanitize";

const copy: Record<Locale, { subject: string; title: (n: string) => string; body: (loc: string) => string; foot: string }> = {
  en: {
    subject: "We received your inquiry — ARIAD Psychological Services",
    title: (n) => `Thank you, ${n}.`,
    body: (loc) =>
      `We've received your inquiry for our <strong>${loc}</strong> office. A member of our care team will review it and reach out within 1–2 business days to talk through your needs and next steps.`,
    foot: "Your information is kept confidential. Reply to this email if you need to update anything.",
  },
  fr: {
    subject: "Nous avons bien reçu votre demande — ARIAD Psychological Services",
    title: (n) => `Merci, ${n}.`,
    body: (loc) =>
      `Nous avons bien reçu votre demande pour notre cabinet de <strong>${loc}</strong>. Un membre de notre équipe l'examinera et vous recontactera sous 1 à 2 jours ouvrés pour discuter de vos besoins et des prochaines étapes.`,
    foot: "Vos informations restent confidentielles. Répondez à cet e-mail pour toute modification.",
  },
  es: {
    subject: "Hemos recibido su consulta — ARIAD Psychological Services",
    title: (n) => `Gracias, ${n}.`,
    body: (loc) =>
      `Hemos recibido su consulta para nuestra oficina de <strong>${loc}</strong>. Un miembro de nuestro equipo la revisará y se comunicará con usted en 1 a 2 días hábiles para hablar de sus necesidades y los próximos pasos.`,
    foot: "Su información es confidencial. Responda a este correo si necesita actualizar algún dato.",
  },
};

export function clientConfirmation(locale: Locale, name: string, location: string) {
  const c = copy[locale];
  return {
    subject: c.subject,
    title: escapeHtml(c.title(name)),
    html: `<p style="margin:0 0 16px;color:#4f5b5d;line-height:1.7">${c.body(escapeHtml(location))}</p>
<p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e1e1da;color:#7c8789;font-size:13px;line-height:1.6">${c.foot}</p>`,
  };
}

export function adminNotification(data: Record<string, string>) {
  const rows = Object.entries(data)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#7c8789;font-size:13px;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 0;color:#0d1a1b;font-size:14px;line-height:1.6">${escapeHtml(v || "—").replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse">${rows}</table>`;
}

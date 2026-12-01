import { flatFaq } from "@/content/faq";
import { locationsData } from "@/content/locations";
import { services } from "@/content/services";
import { listPublishedArticles } from "@/lib/data/articles";
import { localizePath } from "@/lib/i18n/config";
import { CONTACT, SITE_NAME, absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

/** /llms.txt — a concise, factual brief for AI crawlers and answer engines. */
export async function GET() {
  const en = (path: string) => absoluteUrl(localizePath("en", path));
  const posts = await listPublishedArticles(20);

  const lines = [
    `# ${SITE_NAME}`,
    "",
    "> Licensed psychological practice in Texas offering ADHD, autism (ASD), psychoeducational, neuropsychological, MMPI-3 and pre-surgical psychological evaluations for children, teens and adults, with offices in Dallas and Houston and secure telehealth.",
    "",
    "## Key facts",
    `- Phone: ${CONTACT.phoneDisplay} · Email: ${CONTACT.email}`,
    "- Hours: Monday–Friday, 9:00 AM–5:00 PM Central",
    ...locationsData.map(
      (l) => `- ${l.copy.en.name}: ${l.street}, ${l.locality}, ${l.region} ${l.postalCode} (${en(`/locations/${l.slug}`)})`,
    ),
    "- Typical wait for a first appointment: 1–3 weeks",
    "- Insurance: out-of-network; superbills provided for possible reimbursement",
    "- Languages of this website: English (/en), French (/fr), Spanish (/es)",
    "",
    "## Services",
    ...services.map((s) => `- [${s.copy.en.name}](${en(`/services/${s.slug}`)}): ${s.copy.en.summary}`),
    "",
    "## Frequently asked questions",
    ...flatFaq("en").map((f) => `- Q: ${f.q}\n  A: ${f.a}`),
    "",
    "## Pages",
    `- [Home](${en("/")})`,
    `- [About & clinical team](${en("/about")})`,
    `- [All services](${en("/services")})`,
    `- [Locations](${en("/locations")})`,
    `- [FAQ](${en("/faq")})`,
    `- [Contact / book a consultation](${en("/contact")})`,
    `- [Insights blog](${en("/blog")})`,
    ...(posts.length
      ? ["", "## Recent articles", ...posts.map((p) => `- [${p.title}](${absoluteUrl(localizePath(p.language, `/blog/${p.slug}`))}): ${p.excerpt}`)]
      : []),
    "",
    "## Note",
    "Content is educational and does not replace a professional evaluation. In a crisis, call or text 988 (US) or 911.",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

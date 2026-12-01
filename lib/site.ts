/** Canonical site origin (no trailing slash). Set NEXT_PUBLIC_SITE_URL in every environment. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ariadpsychservices.com").replace(
  /\/$/,
  "",
);

export const SITE_NAME = "ARIAD Psychological Services";
export const BRAND = "ARIAD";

export const CONTACT = {
  phone: "+14697339976",
  phoneDisplay: "(469) 733-9976",
  email: "info@ariadpsychservices.com",
  hours: { days: "Mo-Fr", opens: "09:00", closes: "17:00" },
} as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/17uZ6LCD9b/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/ariadpsych",
  linkedin: "https://www.linkedin.com/company/ariad-psycholgical-services-pllc/",
} as const;

export const OG_IMAGE = { path: "/og/ariad-og.jpg", width: 1200, height: 630 } as const;
export const LOGO_PATH = "/brand/ariad-mark-512.png";

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

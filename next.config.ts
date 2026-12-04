import type { NextConfig } from "next";

/**
 * Legacy / duplicate-content redirects. These run before `proxy.ts`, so every
 * old URL lands on its canonical localized URL in a single 308 hop.
 */
const LEGACY_REDIRECTS: { source: string; destination: string }[] = [
  { source: "/home", destination: "/en" },
  { source: "/:lang(en|fr|es)/home", destination: "/:lang" },
  { source: "/services/autism", destination: "/en/services/asd" },
  { source: "/:lang(en|fr|es)/services/autism", destination: "/:lang/services/asd" },
  { source: "/locations/dallas", destination: "/en/locations/dallas-hq" },
  { source: "/:lang(en|fr|es)/locations/dallas", destination: "/:lang/locations/dallas-hq" },
  // Old public editing URLs now live in the protected admin area.
  { source: "/blog/create", destination: "/admin/posts/new" },
  { source: "/blog/:slug/edit", destination: "/admin/posts/:slug/edit" },
  { source: "/admin", destination: "/admin/dashboard" },
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // X-Frame-Options removed — CSP frame-ancestors below handles this with
  // multi-origin support (BT production + local dev).
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'self' https://www.boringthinkers.com https://boringthinkers.com http://localhost:5173",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  trailingSlash: false,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "*.supabase.in",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
import { NextResponse, type NextRequest } from "next/server";
import {
  LOCALE_COOKIE,
  defaultLocale,
  isLocale,
  localizePath,
  matchAcceptLanguage,
} from "@/lib/i18n/config";

/**
 * Next.js 16 request proxy (formerly `middleware.ts`).
 *
 * - Enforces lowercase URLs (308).
 * - Unprefixed public URLs → locale-prefixed URLs:
 *     • explicit cookie preference → 307 to that locale
 *     • "/" with no cookie → 307 negotiated from Accept-Language
 *     • any other unprefixed path → 308 to /en (stable, crawler-safe)
 * - Persists the active locale in a cookie so the switcher choice sticks.
 *
 * `/api`, `/admin`, Next internals and any file-like path (icon.png,
 * sitemap.xml, robots.txt, llms.txt, …) are excluded by the matcher.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1) Lowercase hygiene (slugs and routes are all lowercase).
  const lower = pathname.toLowerCase();
  if (pathname !== lower) {
    const url = request.nextUrl.clone();
    url.pathname = lower;
    return NextResponse.redirect(url, 308);
  }

  const firstSegment = pathname.split("/")[1];
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

  // 2) Already localized → continue, remembering the locale.
  if (isLocale(firstSegment)) {
    const response = NextResponse.next();
    if (cookieLocale !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  // 3) Unprefixed → redirect to a localized URL.
  let target = defaultLocale;
  let status: 307 | 308 = 308;

  if (isLocale(cookieLocale)) {
    target = cookieLocale;
    status = 307;
  } else if (pathname === "/") {
    target = matchAcceptLanguage(request.headers.get("accept-language")) ?? defaultLocale;
    status = 307;
  }

  const url = request.nextUrl.clone();
  url.pathname = localizePath(target, pathname);
  url.search = search;
  const response = NextResponse.redirect(url, status);
  if (status === 307) response.headers.set("Vary", "Cookie, Accept-Language");
  return response;
}

export const config = {
  matcher: ["/((?!api(?:/|$)|admin(?:/|$)|_next/|_vercel|.*\\..*).*)"],
};

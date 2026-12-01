import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isSlugAvailable, slugify } from "@/lib/data/articles";
import { serverError } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/articles/slug-check?slug=…&exclude=<id> */
export async function GET(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const { searchParams } = new URL(req.url);
  const slug = slugify(searchParams.get("slug") || "");
  if (!slug) return NextResponse.json({ slug, available: false });
  try {
    const available = await isSlugAvailable(slug, searchParams.get("exclude") || undefined);
    return NextResponse.json({ slug, available });
  } catch (error) {
    return serverError("articles:slug-check", error);
  }
}

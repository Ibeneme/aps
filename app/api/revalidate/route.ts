import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { revalidateArticles } from "@/lib/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** POST /api/revalidate — manual cache purge for blog pages (admin). */
export async function POST(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const slug = new URL(req.url).searchParams.get("slug");
  revalidateArticles(slug ? [slug] : []);
  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}

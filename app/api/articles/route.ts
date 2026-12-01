import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createArticle, listAllArticles, parseArticleInput } from "@/lib/data/articles";
import { jsonError, readJson, serverError } from "@/lib/http";
import { revalidateArticles } from "@/lib/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/articles — every post incl. drafts (admin). */
export async function GET(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  try {
    return NextResponse.json({ articles: await listAllArticles() });
  } catch (error) {
    return serverError("articles:list", error);
  }
}

/** POST /api/articles — create a post (admin). */
export async function POST(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const body = await readJson(req);
  if (!body) return jsonError("Invalid JSON body.");
  const parsed = parseArticleInput(body);
  if (!parsed.ok) return jsonError("Please fix the highlighted fields.", 422, { fields: parsed.errors });

  try {
    const article = await createArticle(parsed.data);
    revalidateArticles([article.slug]);
    return NextResponse.json({ success: true, article }, { status: 201 });
  } catch (error) {
    return serverError("articles:create", error);
  }
}

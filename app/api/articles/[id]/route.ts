import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import {
  deleteArticle,
  getArticleByIdOrSlug,
  parseArticleInput,
  updateArticle,
} from "@/lib/data/articles";
import { jsonError, readJson, serverError } from "@/lib/http";
import { revalidateArticles } from "@/lib/revalidate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** GET /api/articles/:idOrSlug (admin — includes drafts and editor JSON). */
export async function GET(req: Request, { params }: Ctx) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const { id } = await params;
  try {
    const article = await getArticleByIdOrSlug(id);
    if (!article) return jsonError("Article not found.", 404);
    return NextResponse.json({ article });
  } catch (error) {
    return serverError("articles:get", error);
  }
}

export async function PUT(req: Request, { params }: Ctx) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const { id } = await params;

  const body = await readJson(req);
  if (!body) return jsonError("Invalid JSON body.");
  const parsed = parseArticleInput(body);
  if (!parsed.ok) return jsonError("Please fix the highlighted fields.", 422, { fields: parsed.errors });

  try {
    const previous = await getArticleByIdOrSlug(id);
    if (!previous) return jsonError("Article not found.", 404);
    const article = await updateArticle(previous.id, parsed.data);
    if (!article) return jsonError("Article not found.", 404);
    revalidateArticles([previous.slug, article.slug]);
    return NextResponse.json({ success: true, article });
  } catch (error) {
    return serverError("articles:update", error);
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const { id } = await params;
  try {
    const existing = await getArticleByIdOrSlug(id);
    if (!existing) return jsonError("Article not found.", 404);
    await deleteArticle(existing.id);
    revalidateArticles([existing.slug]);
    return NextResponse.json({ success: true });
  } catch (error) {
    return serverError("articles:delete", error);
  }
}

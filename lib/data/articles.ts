import "server-only";
import { isValidObjectId } from "mongoose";
import { connectDB, hasDatabase } from "@/lib/mongodb";
import Article, {
  ARTICLE_LANGUAGES,
  ARTICLE_STATUSES,
  type ArticleDoc,
  type ArticleLanguage,
  type ArticleStatus,
} from "@/lib/models/Article";
import { countWords, sanitizeRichText, stripHtml } from "@/lib/sanitize";

/** Serializable article shape shared by server components, API and admin UI. */
export interface ArticleDTO {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  content_json: Record<string, unknown> | null;
  image_url: string;
  image_alt: string;
  og_image_url: string;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  structured_data: Record<string, unknown> | null;
  author: string;
  language: ArticleLanguage;
  status: ArticleStatus;
  word_count: number;
  reading_minutes: number;
  created_at: string;
  updated_at: string;
}

export type ArticleSummary = Omit<ArticleDTO, "content" | "content_json" | "structured_data">;

const PUBLIC_FILTER = { status: { $ne: "draft" as const } };

type LeanArticle = Partial<ArticleDoc> & { _id: unknown };

function toDTO(doc: LeanArticle): ArticleDTO {
  const words = doc.word_count || countWords(doc.content);
  const created = doc.created_at ? new Date(doc.created_at) : new Date(0);
  return {
    id: String(doc._id),
    slug: doc.slug ?? "",
    title: doc.title ?? "Untitled",
    excerpt: doc.excerpt || stripHtml(doc.content).slice(0, 180),
    category: doc.category || "General",
    content: doc.content ?? "",
    content_json: (doc.content_json as Record<string, unknown> | null) ?? null,
    image_url: doc.image_url ?? "",
    image_alt: doc.image_alt ?? "",
    og_image_url: doc.og_image_url ?? "",
    meta_title: doc.meta_title ?? "",
    meta_description: doc.meta_description ?? "",
    canonical_url: doc.canonical_url ?? "",
    structured_data: (doc.structured_data as Record<string, unknown> | null) ?? null,
    author: doc.author || "ARIAD Team",
    language: (ARTICLE_LANGUAGES as readonly string[]).includes(doc.language as string)
      ? (doc.language as ArticleLanguage)
      : "en",
    status: doc.status === "draft" ? "draft" : "published",
    word_count: words,
    reading_minutes: Math.max(1, Math.round(words / 220)),
    created_at: created.toISOString(),
    updated_at: (doc.updated_at ? new Date(doc.updated_at) : created).toISOString(),
  };
}

function toSummary(dto: ArticleDTO): ArticleSummary {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, content_json, structured_data, ...summary } = dto;
  return summary;
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ------------------------------- Public reads ------------------------------ */

export async function listPublishedArticles(limit?: number): Promise<ArticleSummary[]> {
  if (!hasDatabase()) return [];
  try {
    await connectDB();
    let query = Article.find(PUBLIC_FILTER, { content_json: 0, structured_data: 0 }).sort({
      created_at: -1,
    });
    if (limit) query = query.limit(limit);
    const docs = await query.lean();
    return docs.map((d) => toSummary(toDTO(d as unknown as LeanArticle)));
  } catch (error) {
    console.error("[articles] listPublishedArticles failed:", error);
    return [];
  }
}

export async function getPublishedArticleBySlug(slug: string): Promise<ArticleDTO | null> {
  if (!slug || !hasDatabase()) return null;
  try {
    await connectDB();
    const normalized = slug.toLowerCase();
    const doc =
      (await Article.findOne({ ...PUBLIC_FILTER, slug: normalized }).lean()) ??
      (await Article.findOne({
        ...PUBLIC_FILTER,
        slug: { $regex: new RegExp(`^${escapeRegex(slug)}$`, "i") },
      }).lean());
    return doc ? toDTO(doc as unknown as LeanArticle) : null;
  } catch (error) {
    console.error("[articles] getPublishedArticleBySlug failed:", error);
    return null;
  }
}

export async function listRelatedArticles(article: ArticleDTO, limit = 3): Promise<ArticleSummary[]> {
  const all = await listPublishedArticles(24);
  return all
    .filter((a) => a.id !== article.id)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, limit);
}

/* ------------------------------- Admin reads ------------------------------- */

export async function listAllArticles(): Promise<ArticleSummary[]> {
  await connectDB();
  const docs = await Article.find({}, { content_json: 0, structured_data: 0 })
    .sort({ created_at: -1 })
    .lean();
  return docs.map((d) => toSummary(toDTO(d as unknown as LeanArticle)));
}

/** Accepts a Mongo ObjectId or a slug (legacy `/blog/:slug/edit` links). */
export async function getArticleByIdOrSlug(idOrSlug: string): Promise<ArticleDTO | null> {
  await connectDB();
  const doc = isValidObjectId(idOrSlug)
    ? await Article.findById(idOrSlug).lean()
    : await Article.findOne({ slug: idOrSlug.toLowerCase() }).lean();
  return doc ? toDTO(doc as unknown as LeanArticle) : null;
}

export async function isSlugAvailable(slug: string, excludeId?: string): Promise<boolean> {
  await connectDB();
  const normalized = slug.toLowerCase();
  const exists =
    excludeId && isValidObjectId(excludeId)
      ? await Article.exists({ slug: normalized, _id: { $ne: excludeId } })
      : await Article.exists({ slug: normalized });
  return !exists;
}

/* --------------------------------- Writes --------------------------------- */

export interface ArticleInput {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  content_json: Record<string, unknown> | null;
  image_url: string;
  image_alt: string;
  og_image_url: string;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  structured_data: Record<string, unknown> | null;
  author: string;
  language: ArticleLanguage;
  status: ArticleStatus;
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

function str(value: unknown, max = 10_000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function objOrNull(value: unknown): Record<string, unknown> | null {
  if (!value) return null;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }
  return typeof value === "object" ? (value as Record<string, unknown>) : null;
}

function safeUrl(value: unknown): string {
  const v = str(value, 2048);
  return /^https?:\/\//i.test(v) || v.startsWith("/") ? v : "";
}

export type ParseResult = { ok: true; data: ArticleInput } | { ok: false; errors: Record<string, string> };

/** Validates and normalizes an untrusted payload from the admin editor. */
export function parseArticleInput(body: Record<string, unknown>): ParseResult {
  const errors: Record<string, string> = {};
  const title = str(body.title, 220);
  const content = sanitizeRichText(str(body.content, 500_000));
  const slug = slugify(str(body.slug) || title);
  const language = str(body.language) as ArticleLanguage;
  const status = str(body.status) as ArticleStatus;

  if (!title) errors.title = "Title is required.";
  if (!slug) errors.slug = "A valid slug is required.";
  if (!stripHtml(content) && !/<img/i.test(content)) errors.content = "Content cannot be empty.";

  const rawStructured = body.structured_data;
  const structured = objOrNull(rawStructured);
  if (rawStructured && typeof rawStructured === "string" && rawStructured.trim() && !structured) {
    errors.structured_data = "Structured data must be valid JSON.";
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      title,
      slug,
      category: str(body.category, 80) || "General",
      excerpt: str(body.excerpt, 600),
      content,
      content_json: objOrNull(body.content_json),
      image_url: safeUrl(body.image_url),
      image_alt: str(body.image_alt, 200),
      og_image_url: safeUrl(body.og_image_url),
      meta_title: str(body.meta_title, 120),
      meta_description: str(body.meta_description, 320),
      canonical_url: safeUrl(body.canonical_url),
      structured_data: structured,
      author: str(body.author, 120) || "ARIAD Team",
      language: (ARTICLE_LANGUAGES as readonly string[]).includes(language) ? language : "en",
      status: (ARTICLE_STATUSES as readonly string[]).includes(status) ? status : "published",
    },
  };
}

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  let candidate = base;
  let n = 2;
  while (!(await isSlugAvailable(candidate, excludeId))) {
    candidate = `${base}-${n++}`;
  }
  return candidate;
}

export async function createArticle(input: ArticleInput): Promise<ArticleDTO> {
  await connectDB();
  const slug = await uniqueSlug(input.slug);
  const doc = await Article.create({ ...input, slug, word_count: countWords(input.content) });
  return toDTO(doc.toObject() as unknown as LeanArticle);
}

export async function updateArticle(id: string, input: ArticleInput): Promise<ArticleDTO | null> {
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const slug = await uniqueSlug(input.slug, id);
  const doc = await Article.findByIdAndUpdate(
    id,
    { ...input, slug, word_count: countWords(input.content) },
    { new: true, runValidators: true },
  ).lean();
  return doc ? toDTO(doc as unknown as LeanArticle) : null;
}

export async function deleteArticle(id: string): Promise<boolean> {
  if (!isValidObjectId(id)) return false;
  await connectDB();
  const res = await Article.findByIdAndDelete(id);
  return Boolean(res);
}

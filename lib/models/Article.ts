import mongoose, { Schema, type Model, type Types } from "mongoose";

export const ARTICLE_STATUSES = ["published", "draft"] as const;
export type ArticleStatus = (typeof ARTICLE_STATUSES)[number];
export const ARTICLE_LANGUAGES = ["en", "fr", "es"] as const;
export type ArticleLanguage = (typeof ARTICLE_LANGUAGES)[number];

export interface ArticleDoc {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  /** Sanitized HTML rendered on the public site. */
  content: string;
  /** Lossless editor document (Tiptap JSON) used to re-open the post for editing. */
  content_json?: Record<string, unknown> | null;
  image_url?: string;
  image_alt?: string;
  og_image_url?: string;
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  structured_data?: Record<string, unknown> | null;
  author?: string;
  language: ArticleLanguage;
  status: ArticleStatus;
  word_count?: number;
  created_at: Date;
  updated_at: Date;
  /** Legacy id from the old Supabase `articles` table (kept for traceability). */
  supabase_id?: string;
}

const ArticleSchema = new Schema<ArticleDoc>(
  {
    title: { type: String, required: true, trim: true, maxlength: 220 },
    slug: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    category: { type: String, default: "General", trim: true, maxlength: 80 },
    excerpt: { type: String, default: "", trim: true, maxlength: 600 },
    content: { type: String, required: true },
    content_json: { type: Schema.Types.Mixed, default: null },
    image_url: { type: String, default: "" },
    image_alt: { type: String, default: "", maxlength: 200 },
    og_image_url: { type: String, default: "" },
    meta_title: { type: String, default: "", maxlength: 120 },
    meta_description: { type: String, default: "", maxlength: 320 },
    canonical_url: { type: String, default: "" },
    structured_data: { type: Schema.Types.Mixed, default: null },
    author: { type: String, default: "ARIAD Team", trim: true },
    language: { type: String, enum: ARTICLE_LANGUAGES, default: "en", index: true },
    status: { type: String, enum: ARTICLE_STATUSES, default: "published", index: true },
    word_count: { type: Number, default: 0 },
    supabase_id: { type: String, index: true },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    minimize: false,
  },
);

ArticleSchema.index({ status: 1, created_at: -1 });
ArticleSchema.index({ title: "text", excerpt: "text", category: "text" });

const Article: Model<ArticleDoc> =
  (mongoose.models.Article as Model<ArticleDoc>) || mongoose.model<ArticleDoc>("Article", ArticleSchema);

export default Article;

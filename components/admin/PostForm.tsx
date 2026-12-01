"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JSONContent } from "@tiptap/react";
import { ArrowLeft, CheckCircle2, ExternalLink, Loader2 } from "lucide-react";
import type { ArticleDTO } from "@/lib/data/articles";
import { uploadImage } from "@/lib/client/upload";
import { WordEditor, type EditorChange } from "@/components/editor/WordEditor";
import { useAdmin } from "./AdminProvider";
import { ImageField } from "./ImageField";

const CATEGORIES = [
  "ADHD",
  "Autism",
  "Learning & School",
  "Parenting",
  "Mental Health",
  "Neuropsychology",
  "Clinic News",
  "General",
];

function slugify(v: string) {
  return v
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 90);
}

interface FormState {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  author: string;
  language: "en" | "fr" | "es";
  status: "published" | "draft";
  image_url: string;
  image_alt: string;
  og_image_url: string;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  structured_data: string;
}

const EMPTY: FormState = {
  title: "",
  slug: "",
  category: "General",
  excerpt: "",
  author: "ARIAD Team",
  language: "en",
  status: "published",
  image_url: "",
  image_alt: "",
  og_image_url: "",
  meta_title: "",
  meta_description: "",
  canonical_url: "",
  structured_data: "",
};

function fromArticle(a: ArticleDTO): FormState {
  return {
    title: a.title,
    slug: a.slug,
    category: a.category,
    excerpt: a.excerpt,
    author: a.author,
    language: a.language,
    status: a.status,
    image_url: a.image_url,
    image_alt: a.image_alt,
    og_image_url: a.og_image_url,
    meta_title: a.meta_title,
    meta_description: a.meta_description,
    canonical_url: a.canonical_url,
    structured_data: a.structured_data
      ? JSON.stringify(a.structured_data, null, 2)
      : "",
  };
}

export function PostForm({ id }: { id?: string }) {
  const router = useRouter();
  const { authFetch, token } = useAdmin();
  const isEdit = Boolean(id);

  const [form, setForm] = useState<FormState>(EMPTY);
  const [initialContent, setInitialContent] = useState<
    JSONContent | string | null
  >(isEdit ? null : "");
  const [loadError, setLoadError] = useState("");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [slugState, setSlugState] = useState<
    "idle" | "checking" | "ok" | "taken"
  >("idle");
  const [saving, setSaving] = useState<"" | "draft" | "published">("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{
    tone: "ok" | "error";
    text: string;
  } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [savedSlug, setSavedSlug] = useState<{
    slug: string;
    lang: string;
    status: string;
  } | null>(null);
  const content = useRef<EditorChange | null>(null);
  const [articleId, setArticleId] = useState<string | undefined>(id);

  // Load existing post
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    authFetch(`/api/articles/${encodeURIComponent(id)}`)
      .then(async (res) => {
        const data = (await res.json()) as {
          article?: ArticleDTO;
          error?: string;
        };
        if (!res.ok || !data.article)
          throw new Error(data.error || "Post not found.");
        if (cancelled) return;
        setForm(fromArticle(data.article));
        setArticleId(data.article.id);
        setInitialContent(data.article.content_json ?? data.article.content);
        setSavedSlug({
          slug: data.article.slug,
          lang: data.article.language,
          status: data.article.status,
        });
        // Legacy /blog/:slug/edit URLs resolve by slug — normalize to the id URL.
        if (id !== data.article.id)
          router.replace(`/admin/posts/${data.article.id}/edit`);
      })
      .catch(
        (e) =>
          !cancelled &&
          setLoadError(e instanceof Error ? e.message : "Post not found."),
      );
    return () => {
      cancelled = true;
    };
  }, [id, authFetch, router]);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  // Debounced slug availability check
  useEffect(() => {
    if (!form.slug) return;
    const t = setTimeout(async () => {
      setSlugState("checking");
      try {
        const qs = new URLSearchParams({
          slug: form.slug,
          ...(articleId ? { exclude: articleId } : {}),
        });
        const res = await authFetch(`/api/articles/slug-check?${qs}`);
        const data = (await res.json()) as { available?: boolean };
        setSlugState(data.available ? "ok" : "taken");
      } catch {
        setSlugState("idle");
      }
    }, 450);
    return () => clearTimeout(t);
  }, [form.slug, articleId, authFetch]);

  const set = useCallback(
    <K extends keyof FormState>(key: K, value: FormState[K]) => {
      setForm((f) => {
        const next = { ...f, [key]: value };
        if (key === "title" && !slugTouched) next.slug = slugify(String(value));
        return next;
      });
      setDirty(true);
      setErrors((e) => ({ ...e, [key]: "" }));
    },
    [slugTouched],
  );

  const onEditorChange = useCallback((change: EditorChange) => {
    const first = content.current === null;
    content.current = change;
    if (!first) setDirty(true);
  }, []);

  const onUpload = useCallback(
    (file: File, onProgress: (p: number) => void) => {
      if (!token) return Promise.reject(new Error("Not signed in."));
      return uploadImage(file, { folder: "content", token, onProgress });
    },
    [token],
  );

  const save = async (status: "draft" | "published") => {
    setMessage(null);
    const errs: Record<string, string> = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    if (!form.slug.trim()) errs.slug = "Slug is required.";
    if (form.structured_data.trim()) {
      try {
        JSON.parse(form.structured_data);
      } catch {
        errs.structured_data = "Must be valid JSON.";
      }
    }
    if (!content.current || content.current.words === 0) {
      if (!/<img/i.test(content.current?.html ?? ""))
        errs.content = "Write something before saving.";
    }
    if (Object.keys(errs).length) {
      setErrors(errs);
      setMessage({ tone: "error", text: "Please fix the highlighted fields." });
      return;
    }

    setSaving(status);
    try {
      const payload = {
        ...form,
        status,
        content: content.current?.html ?? "",
        content_json: content.current?.json ?? null,
        structured_data: form.structured_data.trim() || null,
      };
      const res = await authFetch(
        articleId ? `/api/articles/${articleId}` : "/api/articles",
        {
          method: articleId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
      );
      const data = (await res.json().catch(() => ({}))) as {
        article?: ArticleDTO;
        error?: string;
        fields?: Record<string, string>;
      };
      if (!res.ok || !data.article) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || "Save failed.");
      }
      setDirty(false);
      setForm((f) => ({
        ...f,
        slug: data.article!.slug,
        status: data.article!.status,
      }));
      setSavedSlug({
        slug: data.article.slug,
        lang: data.article.language,
        status: data.article.status,
      });
      setMessage({
        tone: "ok",
        text:
          status === "draft"
            ? "Draft saved."
            : isEdit
              ? "Post updated."
              : "Post published.",
      });
      if (!articleId) {
        setArticleId(data.article.id);
        router.replace(`/admin/posts/${data.article.id}/edit`);
      }
    } catch (e) {
      setMessage({
        tone: "error",
        text: e instanceof Error ? e.message : "Save failed.",
      });
    } finally {
      setSaving("");
    }
  };

  if (loadError) {
    return (
      <div className="rounded-3xl border border-black/10 bg-white p-12 text-center text-[#111] dark:border-white/10 dark:bg-[#141416] dark:text-white">
        <p className="text-lg">{loadError}</p>
        <Link
          href="/admin/dashboard"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#98d8aa] hover:text-[#111] dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]"
        >
          Back to dashboard
        </Link>
      </div>
    );
  }

  const input = (invalid?: boolean) =>
    `mt-2 block w-full rounded-2xl border bg-[#f6f7f8] px-4 py-3 text-[0.9375rem] text-[#111] placeholder:text-[#111]/45 transition-colors focus:bg-white focus:outline-none dark:bg-[#18181b] dark:text-white dark:placeholder:text-white/45 dark:focus:bg-[#111] ${
      invalid
        ? "border-red-500 focus:border-red-500 dark:border-red-400"
        : "border-black/10 hover:border-[#7bc490] focus:border-[#7bc490] dark:border-white/10 dark:hover:border-[#98d8aa] dark:focus:border-[#98d8aa]"
    }`;
  const metaTitle = form.meta_title || form.title;
  const metaDesc = form.meta_description || form.excerpt;
  const previewUrl = savedSlug
    ? `/${savedSlug.lang}/blog/${savedSlug.slug}`
    : null;

  return (
    <div className="text-[#111] dark:text-white">
      {/* Action bar */}
      <div className="sticky top-16 z-30 -mx-4 mb-8 flex flex-wrap items-center gap-3 border-b border-black/10 bg-white/95 px-4 py-3 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]/95 sm:-mx-6 sm:px-6">
        <Link
          href="/admin/dashboard"
          className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[#111]/75 transition-colors hover:bg-[#98d8aa]/20 hover:text-[#23533a] dark:text-white/75 dark:hover:bg-[#7bc490]/15 dark:hover:text-[#98d8aa]"
        >
          <ArrowLeft aria-hidden className="h-4 w-4" /> Dashboard
        </Link>
        <span
          className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/25 px-3 py-1 font-mono text-xs font-semibold text-[#23533a] dark:bg-[#7bc490]/15 dark:text-[#98d8aa]"
          aria-live="polite"
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#7bc490]" />
          {dirty
            ? "Unsaved changes"
            : savedSlug
              ? `Saved · ${savedSlug.status}`
              : "New post"}
        </span>
        <div className="ml-auto flex flex-wrap gap-2">
          {previewUrl && savedSlug?.status === "published" && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/10 bg-[#f6f7f8] px-4 text-sm font-medium text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15"
            >
              View <ExternalLink aria-hidden className="h-3.5 w-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => void save("draft")}
            disabled={!!saving || initialContent === null}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-sm font-medium text-[#111] transition-colors hover:border-[#7bc490] hover:bg-[#98d8aa]/20 disabled:opacity-50 dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15"
          >
            {saving === "draft" && (
              <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
            )}
            Save draft
          </button>
          <button
            type="button"
            onClick={() => void save("published")}
            disabled={!!saving || initialContent === null}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#98d8aa] hover:text-[#111] disabled:opacity-50 dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]"
          >
            {saving === "published" && (
              <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
            )}
            {isEdit && form.status === "published" ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      {message && (
        <p
          role={message.tone === "error" ? "alert" : "status"}
          className={`mb-6 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium ${
            message.tone === "ok"
              ? "bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
              : "bg-red-500/15 text-red-700 dark:text-red-300"
          }`}
        >
          {message.tone === "ok" && (
            <CheckCircle2 aria-hidden className="h-4 w-4" />
          )}
          {message.text}
        </p>
      )}

      <div className="grid gap-8 xl:grid-cols-12">
        {/* Main column */}
        <div className="space-y-6 xl:col-span-8">
          <div className="rounded-3xl border border-black/10 bg-white p-6 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] sm:p-8">
            <label className="block">
              <span className="sr-only">Title</span>
              <input
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Post title"
                aria-invalid={!!errors.title}
                className={`block w-full border-0 border-b bg-transparent pb-3 text-3xl font-semibold tracking-[-0.035em] text-[#111] placeholder:text-[#111]/40 focus:outline-none dark:text-white dark:placeholder:text-white/40 sm:text-4xl ${
                  errors.title
                    ? "border-red-500 focus:border-red-500 dark:border-red-400"
                    : "border-black/10 focus:border-[#7bc490] dark:border-white/10 dark:focus:border-[#98d8aa]"
                }`}
              />
              {errors.title && (
                <span className="mt-2 block text-sm font-medium text-red-600 dark:text-red-400">
                  {errors.title}
                </span>
              )}
            </label>

            <label className="mt-6 block">
              <span className="text-sm font-semibold text-[#111] dark:text-white">
                Excerpt
              </span>
              <textarea
                rows={2}
                maxLength={600}
                value={form.excerpt}
                onChange={(e) => set("excerpt", e.target.value)}
                placeholder="A one or two sentence summary shown on cards and in search results."
                className={input()}
              />
            </label>
          </div>

          {initialContent === null ? (
            <div
              className="grid min-h-[560px] place-items-center rounded-3xl border border-black/10 bg-white text-[#111]/75 dark:border-white/10 dark:bg-[#141416] dark:text-white/75"
              role="status"
            >
              <span className="flex items-center gap-2">
                <Loader2
                  aria-hidden
                  className="h-5 w-5 animate-spin text-[#23533a] dark:text-[#98d8aa]"
                />{" "}
                Loading post…
              </span>
            </div>
          ) : (
            <div className="rounded-3xl border border-black/10 bg-white p-4 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] sm:p-6">
              <WordEditor
                initialContent={initialContent}
                onChange={onEditorChange}
                onUploadImage={onUpload}
                stickyOffset={64 + 65}
              />
              {errors.content && (
                <p className="mt-2 text-sm font-medium text-red-600 dark:text-red-400">
                  {errors.content}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 xl:col-span-4" aria-label="Post settings">
          <section className="space-y-5 rounded-3xl border border-black/10 bg-white p-6 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111] dark:text-white">
                Publishing
              </h2>
              <span className="rounded-full bg-[#98d8aa]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#23533a] dark:bg-[#7bc490]/15 dark:text-[#98d8aa]">
                Meta &amp; URL
              </span>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-[#111] dark:text-white">
                URL slug
              </span>
              <input
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", slugify(e.target.value));
                }}
                aria-invalid={!!errors.slug || slugState === "taken"}
                aria-describedby="slug-help"
                className={`${input(!!errors.slug || slugState === "taken")} font-mono text-sm`}
              />
              <span
                id="slug-help"
                className="mt-2 block font-mono text-xs text-[#111]/65 dark:text-white/65"
                aria-live="polite"
              >
                /{form.language}/blog/{form.slug || "…"}
                {slugState === "checking" && " · checking…"}
                {slugState === "ok" && " · available"}
                {slugState === "taken" &&
                  " · already used — a number will be appended"}
              </span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-medium text-[#111] dark:text-white">
                  Language
                </span>
                <select
                  value={form.language}
                  onChange={(e) =>
                    set("language", e.target.value as FormState["language"])
                  }
                  className={input()}
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-[#111] dark:text-white">
                  Category
                </span>
                <input
                  list="post-categories"
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  className={input()}
                />
                <datalist id="post-categories">
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-[#111] dark:text-white">
                Author
              </span>
              <input
                value={form.author}
                onChange={(e) => set("author", e.target.value)}
                className={input()}
              />
            </label>
          </section>

          <section className="space-y-5 rounded-3xl border border-black/10 bg-white p-6 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111] dark:text-white">
              Featured image
            </h2>
            <ImageField
              label="Cover image"
              folder="featured"
              value={form.image_url}
              onChange={(url) => set("image_url", url)}
            />
            <label className="block">
              <span className="text-sm font-medium text-[#111] dark:text-white">
                Alt text
              </span>
              <input
                value={form.image_alt}
                onChange={(e) => set("image_alt", e.target.value)}
                placeholder="Describe the image for screen readers"
                className={input()}
              />
            </label>
          </section>

          <section className="space-y-5 rounded-3xl border border-black/10 bg-white p-6 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#111] dark:text-white">
              Search &amp; social
            </h2>
            <div
              className="rounded-2xl border border-black/10 bg-[#f6f7f8] p-4 dark:border-white/10 dark:bg-[#18181b]"
              aria-label="Search result preview"
            >
              <p className="truncate font-mono text-xs text-[#111]/60 dark:text-white/60">
                ariadpsychservices.com › {form.language} › blog
              </p>
              <p className="mt-1 line-clamp-1 text-[1.0625rem] font-medium text-[#23533a] dark:text-[#98d8aa]">
                {metaTitle || "Post title"} | ARIAD
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-[#111]/75 dark:text-white/75">
                {metaDesc || "Meta description preview."}
              </p>
            </div>
            <label className="block">
              <span className="flex justify-between text-sm font-medium text-[#111] dark:text-white">
                Meta title{" "}
                <span
                  className={`tabular font-mono text-xs ${metaTitle.length > 60 ? "text-red-600 dark:text-red-400" : "text-[#111]/60 dark:text-white/60"}`}
                >
                  {metaTitle.length}/60
                </span>
              </span>
              <input
                value={form.meta_title}
                onChange={(e) => set("meta_title", e.target.value)}
                placeholder={form.title}
                className={input()}
              />
            </label>
            <label className="block">
              <span className="flex justify-between text-sm font-medium text-[#111] dark:text-white">
                Meta description
                <span
                  className={`tabular font-mono text-xs ${metaDesc.length > 160 ? "text-red-600 dark:text-red-400" : "text-[#111]/60 dark:text-white/60"}`}
                >
                  {metaDesc.length}/160
                </span>
              </span>
              <textarea
                rows={3}
                value={form.meta_description}
                onChange={(e) => set("meta_description", e.target.value)}
                placeholder={form.excerpt}
                className={input()}
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-[#111] dark:text-white">
                Canonical URL (optional)
              </span>
              <input
                type="url"
                value={form.canonical_url}
                onChange={(e) => set("canonical_url", e.target.value)}
                placeholder="https://…"
                className={input()}
              />
            </label>
            <ImageField
              label="Social share image (1200×630)"
              folder="og"
              value={form.og_image_url}
              onChange={(url) => set("og_image_url", url)}
              aspect="aspect-[1200/630]"
            />
            <label className="block">
              <span className="text-sm font-medium text-[#111] dark:text-white">
                Extra JSON-LD (optional)
              </span>
              <textarea
                rows={5}
                value={form.structured_data}
                onChange={(e) => set("structured_data", e.target.value)}
                placeholder='{"@context":"https://schema.org", …}'
                aria-invalid={!!errors.structured_data}
                className={`${input(!!errors.structured_data)} font-mono text-xs`}
              />
              {errors.structured_data && (
                <span className="mt-2 block text-sm font-medium text-red-600 dark:text-red-400">
                  {errors.structured_data}
                </span>
              )}
            </label>
          </section>
        </aside>
      </div>
    </div>
  );
}

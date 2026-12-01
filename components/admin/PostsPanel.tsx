"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ExternalLink, Loader2, Pencil, RefreshCw, Search, Trash2 } from "lucide-react";
import type { ArticleSummary } from "@/lib/data/articles";
import { ConfirmDialog } from "./ConfirmDialog";
import { useAdmin } from "./AdminProvider";

const dateFmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" });

export function PostsPanel() {
  const { authFetch } = useAdmin();
  const [posts, setPosts] = useState<ArticleSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "published" | "draft">("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [target, setTarget] = useState<ArticleSummary | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await authFetch("/api/articles");
      const data = (await res.json()) as { articles?: ArticleSummary[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to load posts.");
      setPosts(data.articles ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load posts.");
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (status !== "all" && p.status !== status) return false;
      if (q && ![p.title, p.category, p.excerpt, p.slug].some((v) => v.toLowerCase().includes(q))) return false;
      const d = p.created_at.slice(0, 10);
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    });
  }, [posts, query, status, from, to]);

  const remove = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      const res = await authFetch(`/api/articles/${target.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setPosts((p) => p.filter((x) => x.id !== target.id));
      setTarget(null);
    } catch {
      setError("Could not delete the post. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const field =
    "h-11 rounded-full border border-black/10 bg-white px-4 text-sm text-[#111] transition-colors focus:border-[#7bc490] focus:outline-none dark:border-white/10 dark:bg-[#141416] dark:text-white dark:focus:border-[#98d8aa]";

  return (
    <section aria-labelledby="posts-heading" className="text-[#111] dark:text-white">
      <h2 id="posts-heading" className="sr-only">
        Posts
      </h2>

      <dl className="mb-6 grid grid-cols-3 gap-3 sm:max-w-lg">
        {[
          { label: "Total", value: posts.length },
          { label: "Published", value: posts.filter((p) => p.status === "published").length },
          { label: "Drafts", value: posts.filter((p) => p.status === "draft").length },
        ].map((s, idx) => (
          <div
            key={s.label}
            className="rounded-2xl border border-black/10 bg-white p-4 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]"
          >
            <dt className="flex items-center justify-between text-xs font-medium text-[#111]/65 dark:text-white/65">
              <span>{s.label}</span>
              {idx === 1 && <span aria-hidden className="h-2 w-2 rounded-full bg-[#7bc490]" />}
            </dt>
            <dd className="tabular mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#111] dark:text-white">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[240px] flex-1">
          <span className="sr-only">Search posts</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#23533a] dark:text-[#98d8aa]"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, category, slug…"
            className={`${field} w-full pl-10 placeholder:text-[#111]/50 dark:placeholder:text-white/50`}
          />
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className={field}>
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-[#111]/75 dark:text-white/75">
          From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={field} />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-[#111]/75 dark:text-white/75">
          To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className={field} />
        </label>
        <button
          type="button"
          onClick={() => void load()}
          className={`${field} inline-flex items-center gap-2 hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15`}
          aria-label="Refresh"
        >
          <RefreshCw aria-hidden className="h-4 w-4 text-[#23533a] dark:text-[#98d8aa]" />
        </button>
      </div>

      {error && (
        <p role="alert" className="mb-6 rounded-2xl bg-red-500/15 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-3xl border border-black/10 bg-white transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]">
        {loading ? (
          <div className="flex items-center justify-center gap-3 p-16 text-[#111]/75 dark:text-white/75" role="status">
            <Loader2 aria-hidden className="h-5 w-5 animate-spin text-[#23533a] dark:text-[#98d8aa]" /> Loading posts…
          </div>
        ) : filtered.length === 0 ? (
          <p className="p-16 text-center text-[#111]/75 dark:text-white/75">No posts match your filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-black/10 bg-[#f6f7f8] font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111]/65 dark:border-white/10 dark:bg-[#18181b] dark:text-white/65">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Title</th>
                  <th scope="col" className="px-5 py-3.5">Category</th>
                  <th scope="col" className="px-5 py-3.5">Status</th>
                  <th scope="col" className="px-5 py-3.5">Lang</th>
                  <th scope="col" className="px-5 py-3.5">Created</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {filtered.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-[#98d8aa]/10 dark:hover:bg-[#7bc490]/10">
                    <td className="max-w-[420px] px-5 py-4">
                      <Link
                        href={`/admin/posts/${p.id}/edit`}
                        className="font-semibold text-[#111] transition-colors hover:text-[#23533a] dark:text-white dark:hover:text-[#98d8aa]"
                      >
                        {p.title}
                      </Link>
                      <p className="mt-0.5 truncate font-mono text-xs text-[#111]/60 dark:text-white/60">
                        /{p.slug} · {p.word_count.toLocaleString()} words
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-full bg-[#98d8aa]/20 px-3 py-1 text-xs font-medium text-[#23533a] dark:bg-[#7bc490]/15 dark:text-[#98d8aa]">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${
                          p.status === "published"
                            ? "bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
                            : "bg-black/10 text-[#111]/70 dark:bg-white/10 dark:text-white/70"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold uppercase text-[#111]/75 dark:text-white/75">
                      {p.language}
                    </td>
                    <td className="tabular px-5 py-4 text-[#111]/70 dark:text-white/70">
                      {dateFmt.format(new Date(p.created_at))}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        {p.status === "published" && (
                          <a
                            href={`/${p.language}/blog/${p.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${p.title}`}
                            className="grid h-9 w-9 place-items-center rounded-full text-[#111]/70 transition-colors hover:bg-[#98d8aa]/25 hover:text-[#23533a] dark:text-white/70 dark:hover:bg-[#7bc490]/20 dark:hover:text-[#98d8aa]"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                        <Link
                          href={`/admin/posts/${p.id}/edit`}
                          aria-label={`Edit ${p.title}`}
                          className="grid h-9 w-9 place-items-center rounded-full text-[#111]/70 transition-colors hover:bg-[#98d8aa]/25 hover:text-[#23533a] dark:text-white/70 dark:hover:bg-[#7bc490]/20 dark:hover:text-[#98d8aa]"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setTarget(p)}
                          aria-label={`Delete ${p.title}`}
                          className="grid h-9 w-9 place-items-center rounded-full text-[#111]/70 transition-colors hover:bg-red-500/15 hover:text-red-600 dark:text-white/70 dark:hover:bg-red-500/20 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!target}
        title="Delete this post?"
        body={
          <>
            <strong className="text-[#111] dark:text-white">“{target?.title}”</strong> will be permanently removed from the site. This can’t be undone.
          </>
        }
        confirmLabel="Delete permanently"
        busy={deleting}
        onConfirm={remove}
        onClose={() => setTarget(null)}
      />
    </section>
  );
}
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { ConfirmDialog } from "./ConfirmDialog";
import { useAdmin } from "./AdminProvider";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  service: string;
  message: string;
  locale: string;
  status: "new" | "contacted" | "closed";
  read: boolean;
  created_at: string;
}

const dateFmt = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

const STATUS_STYLE: Record<Inquiry["status"], string> = {
  new: "bg-[#98d8aa]/30 text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]",
  contacted:
    "bg-amber-500/15 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  closed: "bg-black/10 text-[#111]/70 dark:bg-white/10 dark:text-white/70",
};

function toCsv(rows: Inquiry[]) {
  const head = [
    "Date",
    "Name",
    "Email",
    "Phone",
    "Location",
    "Service",
    "Status",
    "Language",
    "Message",
  ];
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  return [
    head,
    ...rows.map((r) => [
      r.created_at,
      r.name,
      r.email,
      r.phone,
      r.location,
      r.service,
      r.status,
      r.locale,
      r.message,
    ]),
  ]
    .map((r) => r.map((v) => esc(String(v ?? ""))).join(","))
    .join("\n");
}

export function InquiriesPanel() {
  const { authFetch } = useAdmin();
  const [items, setItems] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | Inquiry["status"]>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [target, setTarget] = useState<Inquiry | "all" | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await authFetch("/api/inquiries");
      const data = (await res.json()) as {
        inquiries?: Inquiry[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Failed to load inquiries.");
      setItems(data.inquiries ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load inquiries.");
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (status !== "all" && i.status !== status) return false;
      if (
        q &&
        ![i.name, i.email, i.phone, i.message, i.service].some((v) =>
          v?.toLowerCase().includes(q),
        )
      )
        return false;
      const d = i.created_at.slice(0, 10);
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    });
  }, [items, query, status, from, to]);

  const patch = async (
    item: Inquiry,
    update: Partial<Pick<Inquiry, "status" | "read">>,
  ) => {
    setItems((list) =>
      list.map((i) => (i.id === item.id ? { ...i, ...update } : i)),
    );
    const res = await authFetch(`/api/inquiries/${item.id}`, {
      method: "PATCH",
      body: JSON.stringify(update),
    });
    if (!res.ok) {
      setItems((list) => list.map((i) => (i.id === item.id ? item : i)));
      setError("Could not update the inquiry.");
    }
  };

  const confirmDelete = async () => {
    if (!target) return;
    setBusy(true);
    try {
      if (target === "all") {
        const res = await authFetch("/api/inquiries/delete-all", {
          method: "DELETE",
        });
        if (!res.ok) throw new Error();
        setItems([]);
      } else {
        const res = await authFetch(`/api/inquiries/${target.id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error();
        setItems((list) => list.filter((i) => i.id !== target.id));
      }
      setTarget(null);
    } catch {
      setError("Delete failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const exportCsv = () => {
    const blob = new Blob([toCsv(filtered)], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ariad-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const field =
    "h-11 rounded-full border border-black/10 bg-white px-4 text-sm text-[#111] transition-colors focus:border-[#7bc490] focus:outline-none dark:border-white/10 dark:bg-[#141416] dark:text-white dark:focus:border-[#98d8aa]";
  const unread = items.filter((i) => !i.read).length;

  return (
    <section
      aria-labelledby="inq-heading"
      className="text-[#111] dark:text-white"
    >
      <h2 id="inq-heading" className="sr-only">
        Inquiries
      </h2>

      <dl className="mb-6 grid grid-cols-2 gap-3 sm:max-w-2xl sm:grid-cols-4">
        {[
          { label: "Total", value: items.length },
          { label: "Unread", value: unread },
          {
            label: "New",
            value: items.filter((i) => i.status === "new").length,
          },
          {
            label: "Closed",
            value: items.filter((i) => i.status === "closed").length,
          },
        ].map((s, idx) => (
          <div
            key={s.label}
            className="rounded-2xl border border-black/10 bg-white p-4 transition-colors duration-300 dark:border-white/10 dark:bg-[#141416]"
          >
            <dt className="flex items-center justify-between text-xs font-medium text-[#111]/65 dark:text-white/65">
              <span>{s.label}</span>
              {idx === 1 && unread > 0 && (
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full bg-[#7bc490]"
                />
              )}
            </dt>
            <dd className="tabular mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#111] dark:text-white">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <label className="relative min-w-[240px] flex-1">
          <span className="sr-only">Search inquiries</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#23533a] dark:text-[#98d8aa]"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, message…"
            className={`${field} w-full pl-10 placeholder:text-[#111]/50 dark:placeholder:text-white/50`}
          />
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className={field}
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-[#111]/75 dark:text-white/75">
          From{" "}
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className={field}
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-[#111]/75 dark:text-white/75">
          To{" "}
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className={field}
          />
        </label>
        <button
          type="button"
          onClick={() => void load()}
          aria-label="Refresh"
          className={`${field} hover:border-[#7bc490] hover:bg-[#98d8aa]/20 dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15`}
        >
          <RefreshCw
            aria-hidden
            className="h-4 w-4 text-[#23533a] dark:text-[#98d8aa]"
          />
        </button>
        <button
          type="button"
          onClick={exportCsv}
          disabled={!filtered.length}
          className={`${field} inline-flex items-center gap-2 font-medium hover:border-[#7bc490] hover:bg-[#98d8aa]/20 disabled:opacity-40 dark:hover:border-[#98d8aa] dark:hover:bg-[#7bc490]/15`}
        >
          <Download
            aria-hidden
            className="h-4 w-4 text-[#23533a] dark:text-[#98d8aa]"
          />{" "}
          CSV
        </button>
        <button
          type="button"
          onClick={() => setTarget("all")}
          disabled={!items.length}
          className={`${field} inline-flex items-center gap-2 font-medium text-red-600 hover:border-red-500/50 hover:bg-red-500/10 disabled:opacity-40 dark:text-red-400 dark:hover:border-red-400/50`}
        >
          <Trash2 aria-hidden className="h-4 w-4" /> Delete all
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mb-6 rounded-2xl bg-red-500/15 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}

      {loading ? (
        <div
          className="flex items-center justify-center gap-3 rounded-3xl border border-black/10 bg-white p-16 text-[#111]/75 dark:border-white/10 dark:bg-[#141416] dark:text-white/75"
          role="status"
        >
          <Loader2
            aria-hidden
            className="h-5 w-5 animate-spin text-[#23533a] dark:text-[#98d8aa]"
          />{" "}
          Loading inquiries…
        </div>
      ) : filtered.length === 0 ? (
        <p className="rounded-3xl border border-black/10 bg-white p-16 text-center text-[#111]/75 dark:border-white/10 dark:bg-[#141416] dark:text-white/75">
          No inquiries match your filters.
        </p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((i) => (
            <li key={i.id}>
              <details
                className="group rounded-3xl border border-black/10 bg-white transition-colors open:border-[#7bc490] dark:border-white/10 dark:bg-[#141416] dark:open:border-[#98d8aa]"
                onToggle={(e) =>
                  (e.currentTarget as HTMLDetailsElement).open &&
                  !i.read &&
                  void patch(i, { read: true })
                }
              >
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-2 p-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-[200px] flex-1 items-center gap-3">
                    {!i.read && (
                      <span
                        aria-label="Unread"
                        className="h-2.5 w-2.5 rounded-full bg-[#7bc490]"
                      />
                    )}
                    <span>
                      <span
                        className={`block ${i.read ? "font-medium" : "font-semibold"} text-[#111] dark:text-white`}
                      >
                        {i.name}
                      </span>
                      <span className="block text-xs text-[#111]/65 dark:text-white/65">
                        {i.service || "General inquiry"}
                      </span>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#98d8aa]/20 px-3 py-1 text-xs font-medium text-[#23533a] dark:bg-[#7bc490]/15 dark:text-[#98d8aa]">
                    <MapPin aria-hidden className="h-3.5 w-3.5" />
                    {i.location}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${STATUS_STYLE[i.status]}`}
                  >
                    {i.status}
                  </span>
                  <span className="tabular text-sm text-[#111]/65 dark:text-white/65">
                    {dateFmt.format(new Date(i.created_at))}
                  </span>
                </summary>
                <div className="grid gap-6 border-t border-black/10 p-5 dark:border-white/10 lg:grid-cols-12">
                  <div className="space-y-2 text-sm lg:col-span-4">
                    <a
                      href={`mailto:${i.email}`}
                      className="flex items-center gap-2 font-medium text-[#111] transition-colors hover:text-[#23533a] dark:text-white dark:hover:text-[#98d8aa]"
                    >
                      <Mail
                        aria-hidden
                        className="h-4 w-4 text-[#23533a] dark:text-[#98d8aa]"
                      />{" "}
                      {i.email}
                    </a>
                    <a
                      href={`tel:${i.phone}`}
                      className="tabular flex items-center gap-2 font-medium text-[#111] transition-colors hover:text-[#23533a] dark:text-white dark:hover:text-[#98d8aa]"
                    >
                      <Phone
                        aria-hidden
                        className="h-4 w-4 text-[#23533a] dark:text-[#98d8aa]"
                      />{" "}
                      {i.phone}
                    </a>
                    <p className="font-mono text-xs text-[#111]/65 dark:text-white/65">
                      Language: {i.locale.toUpperCase()}
                    </p>
                  </div>
                  <p className="whitespace-pre-wrap rounded-2xl bg-[#f6f7f8] p-4 text-[0.9375rem] leading-relaxed text-[#111] dark:bg-[#18181b] dark:text-white lg:col-span-6">
                    {i.message}
                  </p>
                  <div className="flex flex-wrap items-start gap-2 lg:col-span-2 lg:flex-col">
                    <label className="w-full">
                      <span className="sr-only">Status</span>
                      <select
                        value={i.status}
                        onChange={(e) =>
                          void patch(i, {
                            status: e.target.value as Inquiry["status"],
                          })
                        }
                        className="h-10 w-full rounded-full border border-black/10 bg-[#f6f7f8] px-3 text-sm font-medium text-[#111] dark:border-white/10 dark:bg-[#18181b] dark:text-white"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </label>
                    <button
                      type="button"
                      onClick={() => setTarget(i)}
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white text-sm font-medium text-red-600 transition-colors hover:border-red-500/50 hover:bg-red-500/10 dark:border-white/10 dark:bg-[#18181b] dark:text-red-400 dark:hover:border-red-400/50"
                    >
                      <Trash2 aria-hidden className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!target}
        title={
          target === "all" ? "Delete all inquiries?" : "Delete this inquiry?"
        }
        body={
          target === "all"
            ? `All ${items.length} inquiries will be permanently removed. Consider exporting a CSV first.`
            : "This inquiry will be permanently removed."
        }
        confirmLabel="Delete"
        busy={busy}
        onConfirm={confirmDelete}
        onClose={() => setTarget(null)}
      />
    </section>
  );
}

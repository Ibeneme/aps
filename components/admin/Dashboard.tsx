"use client";

import { useState } from "react";
import { FileText, MessageSquare } from "lucide-react";
import { AdminShell } from "./AdminShell";
import { InquiriesPanel } from "./InquiriesPanel";
import { PostsPanel } from "./PostsPanel";

type Tab = "posts" | "inquiries";

export function Dashboard() {
  const [tab, setTab] = useState<Tab>("posts");
  const tabs: { id: Tab; label: string; Icon: typeof FileText }[] = [
    { id: "posts", label: "Posts", Icon: FileText },
    { id: "inquiries", label: "Inquiries", Icon: MessageSquare },
  ];

  return (
    <AdminShell title="Dashboard">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
        <div
          role="tablist"
          aria-label="Dashboard sections"
          className="inline-flex rounded-full border border-black/10 bg-[#f6f7f8] p-1 transition-colors duration-300 dark:border-white/10 dark:bg-[#18181b]"
        >
          {tabs.map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#98d8aa] font-semibold text-[#111] dark:bg-[#7bc490] dark:text-[#111]"
                    : "text-[#111]/70 hover:text-[#111] dark:text-white/70 dark:hover:text-white"
                }`}
              >
                <Icon
                  aria-hidden
                  className={`h-4 w-4 ${
                    active
                      ? "text-[#111]"
                      : "text-[#23533a] dark:text-[#98d8aa]"
                  }`}
                />
                {label}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/25 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:bg-[#7bc490]/15 dark:text-[#98d8aa]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
          />
          {tab === "posts" ? "Content Library" : "Client Messages"}
        </span>
      </div>

      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        className="rounded-2xl bg-[#f6f7f8]/70 p-4 transition-colors duration-300 dark:bg-[#18181b]/70 sm:p-6"
      >
        {tab === "posts" ? <PostsPanel /> : <InquiriesPanel />}
      </div>
    </AdminShell>
  );
}

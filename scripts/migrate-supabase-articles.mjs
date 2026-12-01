#!/usr/bin/env node
/**
 * One-off migration: copy every row of the legacy Supabase `articles` table
 * into MongoDB (upsert by slug — safe to re-run). The running app no longer
 * reads Supabase tables; Supabase is kept for image storage only.
 *
 *   node --env-file=.env.local scripts/migrate-supabase-articles.mjs
 *
 * Needs: MONGODB_URI, SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and
 * SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY with read access).
 */
import mongoose from "mongoose";
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
if (!process.env.MONGODB_URI || !url || !key) {
  console.error("Missing MONGODB_URI / SUPABASE_URL / SUPABASE key.");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });
await mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.MONGODB_DB || undefined });

const articles = mongoose.connection.collection("articles");
const PAGE = 1000;
let page = 0;
let upserted = 0;
let failed = 0;

const words = (html = "") => html.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;

for (;;) {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: true })
    .range(page * PAGE, page * PAGE + PAGE - 1);
  if (error) {
    console.error("Supabase error:", error.message);
    process.exit(1);
  }
  if (!data?.length) break;

  for (const row of data) {
    if (!row.slug) {
      failed++;
      continue;
    }
    let structured = row.structured_data ?? null;
    if (typeof structured === "string") {
      try { structured = JSON.parse(structured); } catch { structured = null; }
    }
    try {
      await articles.updateOne(
        { slug: String(row.slug).toLowerCase() },
        {
          $set: {
            title: row.title || "Untitled",
            slug: String(row.slug).toLowerCase(),
            excerpt: row.excerpt || "",
            content: row.content || "",
            category: row.category || "General",
            image_url: row.image_url || "",
            og_image_url: row.og_image_url || "",
            meta_title: row.meta_title || "",
            meta_description: row.meta_description || "",
            canonical_url: row.canonical_url || "",
            structured_data: structured,
            author: row.author || "ARIAD Team",
            language: "en",
            status: "published",
            word_count: words(row.content),
            supabase_id: String(row.id),
            updated_at: new Date(row.updated_at || row.created_at || Date.now()),
          },
          $setOnInsert: { created_at: new Date(row.created_at || Date.now()), content_json: null },
        },
        { upsert: true },
      );
      upserted++;
    } catch (e) {
      failed++;
      console.error(`Failed ${row.slug}:`, e.message);
    }
  }
  if (data.length < PAGE) break;
  page++;
}

console.log(`Done. ${upserted} upserted, ${failed} skipped/failed.`);
await mongoose.disconnect();

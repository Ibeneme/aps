#!/usr/bin/env node
/**
 * One-off migration: Supabase `articles` table  ->  MongoDB `articles` collection.
 *
 *   node scripts/migrate-articles.mjs              # import new posts (skips slugs already in Mongo)
 *   node scripts/migrate-articles.mjs --overwrite  # also replace posts that already exist
 *   node scripts/migrate-articles.mjs --dry-run    # show what would happen, write nothing
 *   node scripts/migrate-articles.mjs --file scripts/data/supabase-articles.json
 *                                                  # use the saved export instead of Supabase
 *
 * Reads MONGODB_URI / MONGODB_DB (and optional SUPABASE_* vars) from the
 * environment or .env.local. Image URLs are kept as-is: images stay in
 * Supabase Storage, only the article data moves.
 */
import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const OVERWRITE = args.includes("--overwrite");
const fileArg = args.includes("--file") ? args[args.indexOf("--file") + 1] : null;

/* ------------------------------ env loading ------------------------------ */
for (const name of [".env.local", ".env"]) {
  const p = path.resolve(process.cwd(), name);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

const SUPABASE_URL = (
  process.env.SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://icstsbvoookvzyxhjwre.supabase.co"
).replace(/\/$/, "");
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_9dc0h-8ClfWTdNrZo6Ec_Q_eAjthZ6r";

/* --------------------------------- fetch --------------------------------- */
async function fetchFromSupabase() {
  const rows = [];
  const PAGE = 1000;
  for (let offset = 0; ; offset += PAGE) {
    const url = `${SUPABASE_URL}/rest/v1/articles?select=*&order=created_at.desc&limit=${PAGE}&offset=${offset}`;
    const res = await fetch(url, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (!res.ok) throw new Error(`Supabase responded ${res.status}: ${await res.text()}`);
    const page = await res.json();
    rows.push(...page);
    if (page.length < PAGE) break;
  }
  return rows;
}

/* ------------------------------- cleaning -------------------------------- */
const textOf = (html) => (html || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const squash = (s) => textOf(s).toLowerCase().replace(/[^a-z0-9]/g, "");
const EMPTY_BLOCK = /<(p|div|h[1-6])\b[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/\1>/gi;

function cleanContent(html, title) {
  let s = String(html || "");

  // SEO keyword dumps that were left in the body with a strikethrough.
  s = s.replace(/<p\b[^>]*>\s*<span\b[^>]*line-through[^>]*>\s*Keywords:[\s\S]*?<\/span>\s*<\/p>/gi, "");

  // Empty spacer blocks (<div><br></div>, <h2><br></h2>…); CSS already spaces blocks.
  s = s.replace(EMPTY_BLOCK, "");

  // The page already renders the title as the <h1>; drop a duplicate title heading at the top.
  s = s.replace(/^\s*<(h[12])\b[^>]*>([\s\S]*?)<\/\1>/i, (whole, tag, inner) =>
    tag.toLowerCase() === "h1" || squash(inner) === squash(title) ? "" : whole,
  );
  // Only one <h1> per page.
  s = s.replace(/<h1\b/gi, "<h2").replace(/<\/h1>/gi, "</h2>");

  // Blank lines typed inside a text block render as a single space — keep them as breaks.
  s = s.replace(/([^>\s])\s*\n\s*\n\s*(?=[^<\s])/g, "$1<br><br>");

  return s.trim();
}

function cleanExcerpt(excerpt, max = 600) {
  let s = String(excerpt || "").trim();
  if (s.length <= max) return s;
  s = s.split(/\n\s*\n/)[0].trim(); // first paragraph
  if (s.length <= max) return s;
  return s.slice(0, s.lastIndexOf(" ", max - 1)).trim() + "…";
}

const CATEGORY_MAP = {
  "self-esteem": "Self-Esteem",
  "work-psychology": "Work Psychology",
  autism: "Autism",
  adhd: "ADHD",
  general: "General",
  "mental health": "Mental Health",
  "child psychology": "Child Psychology",
  "meet your psychologist: dr. isoken adodo": "Our Team",
};
function cleanCategory(c) {
  const raw = String(c || "General").trim();
  return CATEGORY_MAP[raw.toLowerCase()] ?? raw.replace(/\b\w/g, (ch) => ch.toUpperCase()).slice(0, 80);
}

// The site's title template already appends the brand.
const cleanMetaTitle = (t) => String(t || "").replace(/\s*[|–-]\s*ARIAD Psychological Services\s*$/i, "").trim().slice(0, 120);

function toMongo(row) {
  const title = String(row.title || "Untitled").trim().slice(0, 220);
  const content = cleanContent(row.content, title);
  const words = textOf(content).split(" ").filter(Boolean).length;
  const created = row.created_at ? new Date(row.created_at) : new Date();
  return {
    title,
    slug: String(row.slug).toLowerCase().trim(),
    category: cleanCategory(row.category),
    excerpt: cleanExcerpt(row.excerpt),
    content,
    content_json: null,
    image_url: row.image_url || "",
    image_alt: title.slice(0, 200),
    og_image_url: row.og_image_url || "",
    meta_title: cleanMetaTitle(row.meta_title),
    meta_description: String(row.meta_description || "").trim().slice(0, 320),
    // The old canonical URLs point at the staging domain / un-localized paths and the
    // stored JSON-LD contains test data ("NWEW", wrong headlines). The blog page builds
    // both correctly on its own, so they are intentionally reset.
    canonical_url: "",
    structured_data: null,
    author: row.author || "ARIAD Team",
    language: "en",
    status: "published",
    word_count: words,
    created_at: created,
    updated_at: row.updated_at ? new Date(row.updated_at) : created,
    supabase_id: String(row.id),
  };
}

/* ---------------------------------- run ---------------------------------- */
async function main() {
  let rows;
  if (fileArg) {
    rows = JSON.parse(fs.readFileSync(path.resolve(fileArg), "utf8"));
    console.log(`Loaded ${rows.length} articles from ${fileArg}`);
  } else {
    rows = await fetchFromSupabase();
    console.log(`Fetched ${rows.length} articles from Supabase`);
  }

  const docs = rows.filter((r) => r?.slug).map(toMongo);
  const skipped = rows.length - docs.length;
  if (skipped) console.warn(`Skipping ${skipped} row(s) with no slug`);

  if (DRY) {
    for (const d of docs) console.log(`- [${d.category}] ${d.slug} (${d.word_count} words)`);
    console.log("\nDry run — nothing written.");
    return;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set (add it to .env.local).");
  await mongoose.connect(uri, { dbName: process.env.MONGODB_DB || undefined });
  const col = mongoose.connection.collection("articles");
  await col.createIndex({ slug: 1 }, { unique: true });

  const ops = docs.map((d) => ({
    updateOne: {
      filter: { slug: d.slug },
      update: OVERWRITE ? { $set: d } : { $setOnInsert: d },
      upsert: true,
    },
  }));
  const res = await col.bulkWrite(ops, { ordered: false });
  console.log(
    `Done: ${res.upsertedCount} added, ${res.modifiedCount} updated, ` +
      `${docs.length - res.upsertedCount - res.modifiedCount} already present (unchanged).`,
  );
  if (!OVERWRITE && docs.length - res.upsertedCount > 0) {
    console.log("Existing posts were left alone. Re-run with --overwrite to replace them.");
  }
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Migration failed:", err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});

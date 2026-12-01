import "server-only";
import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { EXTENSION_BY_TYPE, validateImageFile, type UploadFolder } from "@/lib/uploads";

/**
 * Supabase is used ONLY for image storage (and the keep-alive ping).
 * All application data lives in MongoDB.
 */
let client: SupabaseClient | null = null;

function config() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "blog-images";
  const isPublic = (process.env.SUPABASE_BUCKET_PUBLIC ?? "true") !== "false";
  return { url, key, bucket, isPublic };
}

export function isStorageConfigured(): boolean {
  const { url, key } = config();
  return Boolean(url && key);
}

export function getStorageClient(): SupabaseClient {
  if (client) return client;
  const { url, key } = config();
  if (!url || !key) {
    throw new Error("Supabase storage is not configured (SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY).");
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}

export interface UploadTicket {
  /** Pre-signed URL the browser PUTs the file to (lets us report real progress). */
  signedUrl: string;
  path: string;
  /** Public (or long-lived signed) URL to store in the post. */
  url: string;
}

const SIGNED_READ_TTL = 60 * 60 * 24 * 365; // 1 year, only used for private buckets

export async function createImageUploadTicket(input: {
  contentType: string;
  size: number;
  folder: UploadFolder;
}): Promise<UploadTicket> {
  const error = validateImageFile({ type: input.contentType, size: input.size });
  if (error) throw new UploadValidationError(error);

  const { bucket, isPublic } = config();
  const storage = getStorageClient().storage.from(bucket);
  const now = new Date();
  const ext = EXTENSION_BY_TYPE[input.contentType] ?? "bin";
  const path = `${input.folder}/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.${ext}`;

  const { data, error: signError } = await storage.createSignedUploadUrl(path);
  if (signError || !data) throw new Error(signError?.message || "Could not create upload URL.");

  let url: string;
  if (isPublic) {
    url = storage.getPublicUrl(path).data.publicUrl;
  } else {
    const { data: signed, error: readError } = await storage.createSignedUrl(path, SIGNED_READ_TTL);
    if (readError || !signed) throw new Error(readError?.message || "Could not sign read URL.");
    url = signed.signedUrl;
  }

  return { signedUrl: data.signedUrl, path, url };
}

export class UploadValidationError extends Error {}

/** Lightweight activity ping so free-tier projects are not paused for inactivity. */
export async function pingSupabase(): Promise<{
  ok: boolean;
  checks: Record<string, { ok: boolean; ms: number; detail?: string }>;
}> {
  const { url, key, bucket } = config();
  if (!url || !key) {
    return { ok: false, checks: { config: { ok: false, ms: 0, detail: "Supabase not configured" } } };
  }

  const timed = async (fn: () => Promise<void>) => {
    const started = Date.now();
    try {
      await fn();
      return { ok: true, ms: Date.now() - started };
    } catch (e) {
      return { ok: false, ms: Date.now() - started, detail: e instanceof Error ? e.message : String(e) };
    }
  };

  const [auth, storage] = await Promise.all([
    timed(async () => {
      const res = await fetch(`${url.replace(/\/$/, "")}/auth/v1/health`, {
        headers: { apikey: key },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`auth health HTTP ${res.status}`);
    }),
    timed(async () => {
      // A real storage query touches the project's Postgres (storage schema).
      const { error } = await getStorageClient().storage.from(bucket).list("", { limit: 1 });
      if (error) throw new Error(error.message);
    }),
  ]);

  return { ok: auth.ok || storage.ok, checks: { auth, storage } };
}

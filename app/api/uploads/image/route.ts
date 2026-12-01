import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError, readJson, serverError } from "@/lib/http";
import {
  UploadValidationError,
  createImageUploadTicket,
  isStorageConfigured,
} from "@/lib/supabase/storage";
import { UPLOAD_FOLDERS, type UploadFolder } from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/uploads/image  { contentType, size, folder }
 * Validates the file and returns a one-time signed upload URL for Supabase
 * Storage. The browser uploads directly (with progress) — no file bytes pass
 * through this server.
 */
export async function POST(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  if (!isStorageConfigured()) return jsonError("Image storage is not configured.", 503);

  const body = await readJson<{ contentType?: string; size?: number; folder?: string }>(req);
  if (!body) return jsonError("Invalid JSON body.");
  const folder = (UPLOAD_FOLDERS as readonly string[]).includes(body.folder || "")
    ? (body.folder as UploadFolder)
    : "content";

  try {
    const ticket = await createImageUploadTicket({
      contentType: String(body.contentType || ""),
      size: Number(body.size || 0),
      folder,
    });
    return NextResponse.json(ticket);
  } catch (error) {
    if (error instanceof UploadValidationError) return jsonError(error.message, 422);
    return serverError("uploads:image", error);
  }
}

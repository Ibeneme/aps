import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { handleAuthAction } from "@/lib/auth-actions";
import { jsonError } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  return handleAuthAction(action, req);
}

/** GET /api/auth/me — validates the stored token (used by the admin guard). */
export async function GET(req: Request, { params }: { params: Promise<{ action: string }> }) {
  const { action } = await params;
  if (action !== "me") return jsonError("Not found", 404);
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  return NextResponse.json({ admin: auth.admin });
}

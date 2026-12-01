import { readJson } from "@/lib/http";
import { handleAuthAction } from "@/lib/auth-actions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Backwards-compatible `{ action }` body endpoint → delegates to /api/auth/[action]. */
export async function POST(req: Request) {
  const clone = req.clone();
  const body = (await readJson<{ action?: string }>(clone)) ?? {};
  return handleAuthAction(body.action || "", req);
}

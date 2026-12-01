import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { pingSupabase } from "@/lib/supabase/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

/**
 * GET /api/cron/supabase-keepalive
 *
 * Pings Supabase (auth health + a 1-row storage query) so a free-tier project
 * is never paused for inactivity. Scheduled every 48h via `vercel.json` and
 * `.github/workflows/supabase-keepalive.yml`.
 *
 * Protection (optional): set CRON_SECRET (Vercel sends `Authorization: Bearer
 * <CRON_SECRET>` automatically) and/or KEEPALIVE_SECRET (send it as the
 * `x-keepalive-secret` header or `?token=`).
 */
export async function GET(req: Request) {
  const secrets = [process.env.CRON_SECRET, process.env.KEEPALIVE_SECRET].filter(
    (s): s is string => Boolean(s),
  );

  if (secrets.length) {
    const url = new URL(req.url);
    const provided = [
      req.headers.get("authorization")?.replace(/^Bearer\s+/i, ""),
      req.headers.get("x-keepalive-secret"),
      url.searchParams.get("token"),
    ].filter((v): v is string => Boolean(v));

    const authorized = provided.some((candidate) => secrets.some((secret) => safeEqual(candidate, secret)));
    if (!authorized) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await pingSupabase();
  const payload = { ...result, at: new Date().toISOString(), nextExpectedWithinHours: 48 };
  if (!result.ok) console.error("[keepalive] Supabase ping failed:", result.checks);
  return NextResponse.json(payload, {
    status: result.ok ? 200 : 502,
    headers: { "Cache-Control": "no-store" },
  });
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

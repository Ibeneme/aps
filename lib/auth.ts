import "server-only";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import type { AdminRole } from "@/lib/models/Admin";

export interface AdminClaims {
  id: string;
  email: string;
  role: AdminRole;
}

const TOKEN_TTL = "7d";
let warned = false;

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET must be set (at least 32 characters) in production.");
  }
  if (!warned) {
    console.warn("[auth] JWT_SECRET missing/short — using an insecure development secret.");
    warned = true;
  }
  return "dev-only-insecure-secret-change-me-0000000000";
}

export function signAdminToken(claims: AdminClaims): string {
  return jwt.sign(claims, getJwtSecret(), { expiresIn: TOKEN_TTL });
}

export function verifyAdminToken(token: string): AdminClaims | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (typeof decoded !== "object" || !decoded) return null;
    const { id, email, role } = decoded as Partial<AdminClaims>;
    if (!id || !email || (role !== "admin" && role !== "superadmin")) return null;
    return { id, email, role };
  } catch {
    return null;
  }
}

function readBearer(req: Request): string | null {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;
  return header.slice(7).trim() || null;
}

type AuthResult =
  | { ok: true; admin: AdminClaims }
  | { ok: false; response: NextResponse };

/** Guard for admin-only route handlers. */
export function requireAdmin(req: Request, role: AdminRole = "admin"): AuthResult {
  const token = readBearer(req);
  const admin = token ? verifyAdminToken(token) : null;
  if (!admin) {
    return { ok: false, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (role === "superadmin" && admin.role !== "superadmin") {
    return { ok: false, response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { ok: true, admin };
}

/** Comma-separated allowlist of emails that may self-provision an admin account. */
export function isAllowlistedAdminEmail(email: string): boolean {
  const list = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}

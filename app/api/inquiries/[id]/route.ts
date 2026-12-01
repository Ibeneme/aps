import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError, readJson, serverError } from "@/lib/http";
import Inquiry, { INQUIRY_STATUSES, type InquiryStatus } from "@/lib/models/Inquiry";
import { connectDB } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** PATCH { status?, read? } */
export async function PATCH(req: Request, { params }: Ctx) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!isValidObjectId(id)) return jsonError("Inquiry not found.", 404);

  const body = (await readJson<{ status?: string; read?: boolean }>(req)) ?? {};
  const update: { status?: InquiryStatus; read?: boolean } = {};
  if (body.status && (INQUIRY_STATUSES as readonly string[]).includes(body.status)) {
    update.status = body.status as InquiryStatus;
  }
  if (typeof body.read === "boolean") update.read = body.read;

  try {
    await connectDB();
    const doc = await Inquiry.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!doc) return jsonError("Inquiry not found.", 404);
    return NextResponse.json({ success: true, status: doc.status, read: doc.read });
  } catch (error) {
    return serverError("inquiries:update", error);
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!isValidObjectId(id)) return jsonError("Inquiry not found.", 404);
  try {
    await connectDB();
    const deleted = await Inquiry.findByIdAndDelete(id);
    if (!deleted) return jsonError("Inquiry not found.", 404);
    return NextResponse.json({ success: true });
  } catch (error) {
    return serverError("inquiries:delete", error);
  }
}

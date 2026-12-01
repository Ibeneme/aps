import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { serverError } from "@/lib/http";
import Inquiry from "@/lib/models/Inquiry";
import { connectDB } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(req: Request) {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;
  try {
    await connectDB();
    const result = await Inquiry.deleteMany({});
    return NextResponse.json({ success: true, deletedCount: result.deletedCount });
  } catch (error) {
    return serverError("inquiries:delete-all", error);
  }
}

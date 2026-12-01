import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { PostForm } from "@/components/admin/PostForm";

export const metadata: Metadata = { title: "New post" };

export default function NewPostPage() {
  return (
    <AdminShell title="New post" actions={<span />}>
      <PostForm />
    </AdminShell>
  );
}

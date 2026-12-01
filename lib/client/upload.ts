import { validateImageFile, type UploadFolder } from "@/lib/uploads";

interface Ticket {
  signedUrl: string;
  path: string;
  url: string;
}

/**
 * Upload an image to Supabase Storage via a server-issued signed URL.
 * Reports real byte progress (0–1) and resolves with the public/signed URL.
 */
export async function uploadImage(
  file: File,
  opts: { folder: UploadFolder; token: string; onProgress?: (fraction: number) => void; signal?: AbortSignal },
): Promise<string> {
  const invalid = validateImageFile(file);
  if (invalid) throw new Error(invalid);

  const res = await fetch("/api/uploads/image", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${opts.token}` },
    body: JSON.stringify({ contentType: file.type, size: file.size, folder: opts.folder }),
    signal: opts.signal,
  });
  const data = (await res.json().catch(() => ({}))) as Partial<Ticket> & { error?: string };
  if (!res.ok || !data.signedUrl || !data.url) throw new Error(data.error || "Could not start the upload.");

  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", data.signedUrl!);
    xhr.setRequestHeader("x-upsert", "false");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) opts.onProgress?.(e.loaded / e.total);
    };
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`Upload failed (${xhr.status}). ${xhr.responseText?.slice(0, 160) || ""}`.trim()));
    xhr.onerror = () => reject(new Error("Network error while uploading."));
    xhr.onabort = () => reject(new DOMException("Upload cancelled", "AbortError"));
    opts.signal?.addEventListener("abort", () => xhr.abort(), { once: true });

    // Same multipart shape supabase-js uses for uploadToSignedUrl().
    const form = new FormData();
    form.append("cacheControl", "31536000");
    form.append("", file);
    xhr.send(form);
  });

  opts.onProgress?.(1);
  return data.url;
}

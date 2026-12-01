"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const TOKEN_KEY = "adminToken";
const PUBLIC_PATHS = ["/admin/login"];

interface AdminContextValue {
  token: string | null;
  email: string | null;
  signIn: (token: string) => void;
  signOut: () => void;
  /** fetch() with the bearer token; signs out automatically on 401. */
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

function readToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || "";
  const isPublic = PUBLIC_PATHS.includes(pathname);

  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [status, setStatus] = useState<"checking" | "ok" | "anon">("checking");

  const signOut = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {}
    setToken(null);
    setEmail(null);
    setStatus("anon");
    router.replace("/admin/login");
  }, [router]);

  const signIn = useCallback((next: string) => {
    try {
      localStorage.setItem(TOKEN_KEY, next);
    } catch {}
    setToken(next);
    setStatus("checking");
  }, []);

  // Validate the stored token with the server (never trust its mere presence).
  useEffect(() => {
    let cancelled = false;
    const stored = token ?? readToken();
    if (!stored) {
      queueMicrotask(() => {
        if (cancelled) return;
        setStatus("anon");
        if (!isPublic)
          router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      });
      return () => {
        cancelled = true;
      };
    }
    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${stored}` },
      cache: "no-store",
    })
      .then(async (res) => {
        if (cancelled) return;
        if (!res.ok) throw new Error("invalid");
        const data = (await res.json()) as { admin: { email: string } };
        setToken(stored);
        setEmail(data.admin.email);
        setStatus("ok");
        if (isPublic) {
          const next = new URLSearchParams(window.location.search).get("next");
          router.replace(
            next &&
              next.startsWith("/admin/") &&
              !next.startsWith("/admin/login")
              ? next
              : "/admin/dashboard",
          );
        }
      })
      .catch(() => {
        if (cancelled) return;
        try {
          localStorage.removeItem(TOKEN_KEY);
        } catch {}
        setToken(null);
        setStatus("anon");
        if (!isPublic)
          router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isPublic]);

  const authFetch = useCallback(
    async (input: string, init: RequestInit = {}) => {
      const headers = new Headers(init.headers);
      if (token) headers.set("Authorization", `Bearer ${token}`);
      if (
        init.body &&
        !(init.body instanceof FormData) &&
        !headers.has("Content-Type")
      ) {
        headers.set("Content-Type", "application/json");
      }
      const res = await fetch(input, { ...init, headers, cache: "no-store" });
      if (res.status === 401) signOut();
      return res;
    },
    [token, signOut],
  );

  const value = useMemo(
    () => ({ token, email, signIn, signOut, authFetch }),
    [token, email, signIn, signOut, authFetch],
  );

  const gate =
    !isPublic && status !== "ok" ? (
      <div
        className="grid min-h-dvh place-items-center bg-[#f6f7f8] px-4 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white"
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-black/10 bg-white px-8 py-7 shadow-sm dark:border-white/10 dark:bg-[#141416]">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#98d8aa]/30 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#7bc490]"
            />
            ARIAD Admin
          </span>
          <div className="flex items-center gap-3 text-sm font-medium text-[#111]/80 dark:text-white/80">
            <Loader2
              aria-hidden
              className="h-5 w-5 animate-spin text-[#23533a] dark:text-[#98d8aa]"
            />
            <span>Verifying admin access…</span>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <AdminContext.Provider value={value}>
      {gate ?? children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within <AdminProvider>");
  return ctx;
}

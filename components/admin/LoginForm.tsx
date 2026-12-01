"use client";

import Image from "next/image";
import { useState } from "react";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { media } from "@/content/media";
import { useAdmin } from "./AdminProvider";

type Mode = "login" | "forgot" | "reset";

export function LoginForm() {
  const { signIn } = useAdmin();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const call = async (action: string, body: Record<string, string>) => {
    const res = await fetch(`/api/auth/${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      token?: string;
      message?: string;
    };
    if (!res.ok) throw new Error(data.error || "Request failed.");
    return data;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (mode === "login") {
        const data = await call("signin", { email, password });
        if (data.token) signIn(data.token);
      } else if (mode === "forgot") {
        const data = await call("forgot-password", { email });
        setNotice(
          data.message || "If this email is registered, a code has been sent.",
        );
        setMode("reset");
      } else {
        const data = await call("reset-password", { email, otp, newPassword });
        setNotice(data.message || "Password updated.");
        setMode("login");
        setPassword("");
        setOtp("");
        setNewPassword("");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  const titles: Record<
    Mode,
    { tag: string; h: string; p: string; cta: string }
  > = {
    login: {
      tag: "Admin Portal",
      h: "Admin sign in",
      p: "Manage posts and client inquiries.",
      cta: "Sign in",
    },
    forgot: {
      tag: "Recovery",
      h: "Reset password",
      p: "We'll email you a 6-digit verification code.",
      cta: "Send code",
    },
    reset: {
      tag: "Verification",
      h: "Set a new password",
      p: "Enter the code from your email and choose a new password.",
      cta: "Update password",
    },
  };

  const input =
    "mt-2 block h-12 w-full rounded-2xl border border-black/10 bg-[#f6f7f8] px-4 text-[#111] placeholder:text-[#111]/45 transition-colors hover:border-[#7bc490] focus:border-[#7bc490] focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#18181b] dark:text-white dark:placeholder:text-white/45 dark:hover:border-[#98d8aa] dark:focus:border-[#98d8aa] dark:focus:bg-[#111]";

  return (
    <main className="grid min-h-dvh place-items-center bg-white px-4 py-12 text-[#111] transition-colors duration-300 dark:bg-[#111] dark:text-white">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-black/10 bg-[#f6f7f8] transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] lg:grid-cols-12">
        {/* Left Brand & Context Panel */}
        <div className="flex flex-col justify-between gap-8 border-b border-black/10 bg-[#98d8aa]/20 p-8 dark:border-white/10 dark:bg-[#7bc490]/10 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white dark:border-white/10 dark:bg-[#18181b]">
                <Image
                  src={media.logoMark}
                  alt=""
                  width={30}
                  height={30}
                  className="h-[30px] w-[30px] object-contain"
                  priority
                />
              </span>
              <div>
                <span className="block font-semibold tracking-[-0.02em] text-[#111] dark:text-white">
                  ARIAD Admin
                </span>
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#23533a] dark:text-[#98d8aa]">
                  {titles[mode].tag}
                </span>
              </div>
            </div>

            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[#111] dark:text-white">
              {titles[mode].h}
            </h1>
            <p
              id="login-desc"
              className="text-sm leading-relaxed text-[#111]/75 dark:text-white/75 sm:text-base"
            >
              {titles[mode].p}
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white/80 p-4 text-xs leading-relaxed text-[#111]/70 dark:border-white/10 dark:bg-[#18181b]/90 dark:text-white/70">
            <div className="flex items-center gap-2 font-mono font-semibold uppercase tracking-[0.1em] text-[#23533a] dark:text-[#98d8aa]">
              <ShieldCheck aria-hidden className="h-4 w-4" />
              <span>Authorized Access</span>
            </div>
            <p className="mt-1.5">
              Sign in with your administrator credentials to publish articles
              and review client inquiries.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <form
          onSubmit={onSubmit}
          className="bg-white p-8 dark:bg-[#141416] sm:p-10 lg:col-span-7"
          aria-describedby="login-desc"
        >
          <div className="space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-[#111] dark:text-white">
                Email
              </span>
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={input}
              />
            </label>

            {mode === "login" && (
              <label className="block">
                <span className="text-sm font-medium text-[#111] dark:text-white">
                  Password
                </span>
                <span className="relative block">
                  <input
                    type={show ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${input} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 mt-1 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#111]/65 transition-colors hover:bg-[#98d8aa]/25 hover:text-[#23533a] dark:text-white/65 dark:hover:bg-[#7bc490]/20 dark:hover:text-[#98d8aa]"
                  >
                    {show ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </span>
              </label>
            )}

            {mode === "reset" && (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-[#111] dark:text-white">
                    Verification code
                  </span>
                  <input
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="\d{6}"
                    maxLength={6}
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className={`${input} tabular tracking-[0.4em]`}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-[#111] dark:text-white">
                    New password (min. 10 characters)
                  </span>
                  <input
                    type="password"
                    minLength={10}
                    required
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={input}
                  />
                </label>
              </>
            )}
          </div>

          {error && (
            <p
              role="alert"
              className="mt-6 rounded-2xl bg-red-500/15 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
            >
              {error}
            </p>
          )}
          {notice && (
            <p
              role="status"
              className="mt-6 rounded-2xl bg-[#98d8aa]/30 px-4 py-3 text-sm font-medium text-[#23533a] dark:bg-[#7bc490]/20 dark:text-[#98d8aa]"
            >
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111] font-semibold text-white transition-colors hover:bg-[#98d8aa] hover:text-[#111] disabled:opacity-60 dark:bg-white dark:text-[#111] dark:hover:bg-[#7bc490]"
          >
            {busy && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}
            {titles[mode].cta}
          </button>

          <div className="mt-6 text-center text-sm">
            {mode === "login" ? (
              <button
                type="button"
                onClick={() => setMode("forgot")}
                className="font-medium text-[#111]/70 underline-offset-4 transition-colors hover:text-[#23533a] hover:underline dark:text-white/70 dark:hover:text-[#98d8aa]"
              >
                Forgot password?
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-medium text-[#111]/70 underline-offset-4 transition-colors hover:text-[#23533a] hover:underline dark:text-white/70 dark:hover:text-[#98d8aa]"
              >
                Back to sign in
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}

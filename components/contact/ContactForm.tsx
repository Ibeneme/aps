"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Select, type SelectOption } from "@/components/ui/Select";

type ServiceOption = { slug: string; name: string };

export type ContactFormLabels = {
  heading?: string;
  name?: string;
  namePlaceholder?: string;
  email?: string;
  emailPlaceholder?: string;
  phone?: string;
  phonePlaceholder?: string;
  location?: string;
  locationPlaceholder?: string;
  locations?: {
    Dallas: string;
    Houston: string;
    Telehealth: string;
  };
  service?: string;
  servicePlaceholder?: string;
  message?: string;
  messagePlaceholder?: string;
  disclaimer?: string;
  consent?: string;
  submit?: string;
  [key: string]: unknown;
};

const inputCls =
  "h-12 w-full rounded-2xl border border-black/15 bg-white px-4 text-sm text-[#111] placeholder:text-[#111]/45 transition-colors focus:border-[#2e6f40] focus:outline-none focus:ring-2 focus:ring-[#98d8aa] dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:placeholder:text-white/45 dark:focus:border-[#98d8aa] dark:focus:ring-[#7bc490]";

const textareaCls =
  "min-h-[132px] w-full rounded-2xl border border-black/15 bg-white p-4 text-sm text-[#111] placeholder:text-[#111]/45 transition-colors focus:border-[#2e6f40] focus:outline-none focus:ring-2 focus:ring-[#98d8aa] dark:border-white/15 dark:bg-[#18181b] dark:text-white dark:placeholder:text-white/45 dark:focus:border-[#98d8aa] dark:focus:ring-[#7bc490]";

export function ContactForm({
  locale,
  labels,
  services,
}: {
  locale: string;
  labels: ContactFormLabels;
  services: ServiceOption[];
}) {
  const searchParams = useSearchParams();
  const initialLocation = searchParams.get("location") ?? "";
  const initialService = searchParams.get("service") ?? "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState(initialLocation);
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const locationOptions: SelectOption[] = [
    {
      value: "Dallas",
      label: labels.locations?.Dallas ?? "Dallas",
      description: "4131 N Central Expy, Suite 900",
    },
    {
      value: "Houston",
      label: labels.locations?.Houston ?? "Houston",
      description: "5718 Westheimer Rd, Suite 1000",
    },
    {
      value: "Telehealth",
      label: labels.locations?.Telehealth ?? "Telehealth",
      description: "Virtual evaluation across Texas",
    },
  ];

  const serviceOptions: SelectOption[] = [
    { value: "", label: labels.servicePlaceholder ?? "Not sure yet" },
    ...services.map((s) => ({ value: s.slug, label: s.name })),
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError("");

    if (!location) {
      setError("Please select a preferred location.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share a little more detail (at least 10 characters).");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          email,
          phone,
          location,
          service,
          message,
          company,
          locale,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const fields = data?.fields ? Object.keys(data.fields).join(", ") : "";
        throw new Error(
          res.status === 422 && fields
            ? `Please check: ${fields}.`
            : data?.error || "Something went wrong. Please try again.",
        );
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-3xl border border-black/10 bg-[#f6f7f8] p-6 text-[#111] transition-colors duration-300 dark:border-white/10 dark:bg-[#141416] dark:text-white sm:p-8 lg:p-10">
      <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#111] dark:text-white">
        {labels.heading ?? "Tell us about you"}
      </h2>

      {submitted ? (
        <div className="mt-8 rounded-2xl border border-[#7bc490]/50 bg-[#98d8aa]/25 p-6 text-[#111] dark:bg-[#7bc490]/15 dark:text-white">
          <div className="flex items-center gap-2.5 text-[#23533a] dark:text-[#98d8aa]">
            <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
            <p className="font-semibold">
              Inquiry received ({locale.toUpperCase()})
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#111]/80 dark:text-white/80">
            Thank you, {fullName || "there"}. Our team will reach out within 1–2
            business days.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFullName("");
              setEmail("");
              setPhone("");
              setLocation("");
              setService("");
              setMessage("");
            }}
            className="mt-5 inline-flex h-10 items-center rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-[#111] transition-colors hover:border-[#7bc490] dark:border-white/15 dark:bg-[#18181b] dark:text-white"
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-[#111] dark:text-white"
            >
              {labels.name ?? "Full name"}{" "}
              <span className="text-[#2e6f40] dark:text-[#98d8aa]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={labels.namePlaceholder ?? "e.g., Jordan Taylor"}
              className={inputCls}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-[#111] dark:text-white"
              >
                {labels.email ?? "Email address"}{" "}
                <span className="text-[#2e6f40] dark:text-[#98d8aa]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={labels.emailPlaceholder ?? "you@example.com"}
                className={inputCls}
              />
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-[#111] dark:text-white"
              >
                {labels.phone ?? "Phone number"}{" "}
                <span className="text-[#2e6f40] dark:text-[#98d8aa]">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={labels.phonePlaceholder ?? "(469) 555-0194"}
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-location"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-[#111] dark:text-white"
              >
                {labels.location ?? "Preferred location"}{" "}
                <span className="text-[#2e6f40] dark:text-[#98d8aa]">*</span>
              </label>
              <Select
                id="contact-location"
                name="location"
                value={location}
                onChange={setLocation}
                options={locationOptions}
                placeholder={labels.locationPlaceholder ?? "Select a location"}
                required
              />
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-[#111] dark:text-white"
              >
                {labels.service ?? "Service of interest (optional)"}
              </label>
              <Select
                id="contact-service"
                name="service"
                value={service}
                onChange={setService}
                options={serviceOptions}
                placeholder={labels.servicePlaceholder ?? "Not sure yet"}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-[#111] dark:text-white"
            >
              {labels.message ?? "How can we help?"}{" "}
              <span className="text-[#2e6f40] dark:text-[#98d8aa]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                labels.messagePlaceholder ??
                "Share a few details about your concerns or questions..."
              }
              className={textareaCls}
            />
          </div>

          {/* Honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <p className="text-xs leading-relaxed text-[#111]/65 dark:text-white/65">
            {labels.disclaimer ??
              labels.consent ??
              "By sending this form you agree to be contacted about your inquiry. Please don't include sensitive medical details."}
          </p>

          {error && (
            <p
              role="alert"
              className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-200"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className="group inline-flex h-12 disabled:cursor-not-allowed disabled:opacity-60 items-center gap-2 rounded-full bg-[#98d8aa] px-6 text-sm font-semibold text-[#111] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7bc490] dark:bg-[#7bc490] dark:hover:bg-[#98d8aa]"
          >
            <span>{sending ? "Sending…" : (labels.submit ?? "Send inquiry")}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </form>
      )}
    </div>
  );
}

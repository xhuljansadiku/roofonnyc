"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PHONE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const SERVICES = [
  "Flat Roof Installation & Repair",
  "Shingle Roof Repair & Installation",
  "Roof Inspection & Maintenance",
  "Waterproofing Services",
  "Commercial Roofing Services",
  "Rooftop Decks & Pavers",
  "New Skylight & Hatch Installation",
  "Gutters & Metals Installation",
  "Other",
];

const inputCls =
  "w-full border border-stone-300 bg-white px-4 py-3.5 text-[15px] font-semibold text-stone-900 placeholder:font-medium placeholder:text-stone-400 outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15";
const labelCls = "mb-2 block text-[11px] font-extrabold uppercase tracking-[0.14em] text-stone-500";

export default function QuoteForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "unconfigured">("idle");
  const [propertyType, setPropertyType] = useState<string>("");
  // Bllokon dërgimin e dyfishtë (dy klikime të shpejta): një kërkesë, një email, një event generate_lead.
  const submitting = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      full_name: String(fd.get("full_name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      property_type: propertyType,
      service: String(fd.get("service") || ""),
      service_date: String(fd.get("service_date") || ""),
      message: String(fd.get("message") || "").trim(),
      company: String(fd.get("company") || ""), // honeypot
      source: "roofonnyc.com quote form",
    };
    if (!payload.full_name || !payload.email || !payload.phone) return;
    if (submitting.current) return;
    submitting.current = true;

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        // Konvertimi numërohet vetëm këtu (jo nga faqja /thank-you/), pa të dhëna personale.
        trackEvent("generate_lead", { form_name: "quote_form", service: payload.service || undefined });
        router.push("/thank-you/");
        return;
      }
      submitting.current = false;
      setStatus(res.status === 503 ? "unconfigured" : "error");
    } catch {
      submitting.current = false;
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="p-7 sm:p-10" noValidate={false}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className={labelCls}>Full Name *</label>
          <input id="full_name" name="full_name" required placeholder="Your name" className={inputCls} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email *</label>
          <input id="email" name="email" type="email" required placeholder="you@email.com" className={inputCls} autoComplete="email" />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone *</label>
          <input id="phone" name="phone" type="tel" required placeholder="(xxx) xxx-xxxx" className={inputCls} autoComplete="tel" />
        </div>
        <div>
          <label className={labelCls}>Property Type</label>
          <div className="flex flex-wrap gap-2">
            {["Residential", "Commercial", "Other"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setPropertyType(propertyType === t ? "" : t)}
                aria-pressed={propertyType === t}
                className={`border px-4 py-3 text-[13px] font-extrabold uppercase tracking-[0.08em] transition ${
                  propertyType === t
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-stone-300 bg-white text-stone-600 hover:border-brand-600 hover:text-brand-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="service" className={labelCls}>Service</label>
          <select id="service" name="service" defaultValue="" className={inputCls}>
            <option value="" disabled>Select a service</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service_date" className={labelCls}>Preferred Service Date</label>
          <input id="service_date" name="service_date" type="date" className={inputCls} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelCls}>Message</label>
          <textarea id="message" name="message" rows={4} placeholder="Tell us about your roof…" className={inputCls} />
        </div>
        {/* honeypot kundër spam-it — i padukshëm për njerëzit */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-cut bg-brand-600 px-10 py-4 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Get My Free Quote →"}
        </button>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-stone-400">
          Free inspection · No obligation
        </p>
      </div>

      {status === "error" && (
        <p className="mt-5 border-l-4 border-brand-600 bg-brand-50 px-4 py-3 text-sm font-bold text-brand-800">
          Something went wrong sending your request. Please call or text us at{" "}
          <a href={`tel:${PHONE.replace(/[^0-9+]/g, "")}`} className="underline">{PHONE}</a>.
        </p>
      )}
      {status === "unconfigured" && (
        <p className="mt-5 border-l-4 border-brand-600 bg-brand-50 px-4 py-3 text-sm font-bold text-brand-800">
          Online form is being set up. Please call or text us at{" "}
          <a href={`tel:${PHONE.replace(/[^0-9+]/g, "")}`} className="underline">{PHONE}</a>, we answer fast.
        </p>
      )}
    </form>
  );
}

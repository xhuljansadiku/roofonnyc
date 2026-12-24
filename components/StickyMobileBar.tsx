import { PHONE } from "@/lib/site";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

// Shirit fiks vetëm në mobile (<640px) — header-i ka CTA telefoni të fshehur nën sm.
export default function StickyMobileBar() {
  return (
    <div
      data-track-location="sticky_bar"
      className="fixed inset-x-0 bottom-0 z-50 flex sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={TEL}
        className="flex flex-1 items-center justify-center gap-2 bg-brand-600 py-4 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white active:bg-brand-700"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z" />
        </svg>
        Call 24/7
      </a>
      <a
        href="/#quote"
        className="flex flex-1 items-center justify-center gap-2 bg-amber py-4 text-[13px] font-extrabold uppercase tracking-[0.06em] text-amber-ink active:bg-amber-hi"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 4h9l3 3v13a1 1 0 01-1 1H6a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 11h6M9 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Free Quote
      </a>
    </div>
  );
}

// Event-e GA4 mbi Google tag-un ekzistues (app/layout.tsx). Google Ads i merr si konvertime
// duke i importuar nga GA4 (Key events), ndaj këtu nuk ka tag-e direkte të Ads.
// Mos dërgo kurrë të dhëna personale (emër, email, telefon) në parametra.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type EventParams = Record<string, string | number | undefined>;

export function trackEvent(name: "generate_lead" | "phone_click", params: EventParams = {}) {
  // Google tag ngarkohet vetëm në prodhim; lokalisht kjo është no-op.
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

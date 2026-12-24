"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Një listener i vetëm për çdo link tel: në sit, edhe ato brenda përmbajtjes HTML të migruar.
// Montohet një herë te root layout (s'rimontohet gjatë navigimit), ndaj çdo klikim dërgon një event.
export default function PhoneClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (!link) return;
      const location =
        link.closest<HTMLElement>("[data-track-location]")?.dataset.trackLocation ??
        (link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page");
      trackEvent("phone_click", { link_location: location, page_path: window.location.pathname });
    }
    // capture: kapet edhe nëse ndonjë komponent ndalon propagimin
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";
import { PHONE } from "@/lib/site";

type CallNumber = { formatted: string; mobile?: string };
declare global {
  interface Window {
    __callNumber?: CallNumber;
  }
}

const DIGITS = PHONE.replace(/\D/g, "");
// I njëjti tolerim si skripti i Google: deri në 3 karaktere jo-shifra mes shifrave, "(" opsionale.
const TEXT_RE = new RegExp("\\(?" + DIGITS.split("").join("[^0-9]{0,3}"), "g");
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA"]);

function sameNumber(href: string) {
  const d = href.replace(/\D/g, "");
  return (d.length === 11 && d.startsWith("1") ? d.slice(1) : d) === DIGITS;
}

// Google Ads "Calls from website": Google e jep numrin e përcjelljes vetëm për vizitorët nga reklamat,
// përmes phone_conversion_callback (app/layout.tsx). Zëvendësimi automatik i Google ndërron vetëm tekstin
// një herë, pa butonat "Call Now"/sticky bar dhe pa navigimin client-side, ndaj e bëjmë këtu:
// pas hydration (s'ka mismatch) dhe çdo herë që React shton nyje të reja (navigim, menu, mesazhe forme).
export default function CallNumberSwap() {
  useEffect(() => {
    let observer: MutationObserver | null = null;

    function apply(num: CallNumber) {
      const tel = num.mobile || num.formatted;
      const telDigits = tel.replace(/[^\d+]/g, "");
      const href = "tel:" + (telDigits.startsWith("+") ? telDigits : telDigits.length === 10 ? "+1" + telDigits : telDigits);

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          SKIP.has(n.parentElement?.nodeName ?? "") || n.parentElement?.closest("#google-wcc-debug-window")
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
      });
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const t = n as Text;
        TEXT_RE.lastIndex = 0;
        if (TEXT_RE.test(t.data)) t.data = t.data.replace(TEXT_RE, num.formatted);
      }
      document.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"]').forEach((a) => {
        if (sameNumber(a.getAttribute("href") ?? "")) a.setAttribute("href", href);
      });
    }

    function start() {
      const num = window.__callNumber;
      if (!num?.formatted || observer) return;
      apply(num);
      let queued = false;
      observer = new MutationObserver(() => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          observer?.disconnect();
          apply(num);
          observer?.observe(document.body, { childList: true, subtree: true, characterData: true });
        });
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    start();
    window.addEventListener("callnumber", start);
    return () => {
      window.removeEventListener("callnumber", start);
      observer?.disconnect();
    };
  }, []);

  return null;
}

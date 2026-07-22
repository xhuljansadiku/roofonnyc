"use client";

import { useEffect, useRef, useState } from "react";

function parse(value: string) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const [, numStr, suffix] = m;
  const decimals = (numStr.split(".")[1] || "").length;
  const pad = !numStr.includes(".") && numStr.startsWith("0") ? numStr.length : 0;
  return { target: parseFloat(numStr), suffix, decimals, pad };
}

function format(current: number, p: NonNullable<ReturnType<typeof parse>>) {
  return (p.pad ? String(Math.round(current)).padStart(p.pad, "0") : current.toFixed(p.decimals)) + p.suffix;
}

// Numër që animohet nga 0 → vlera reale kur hyn në ekran (IntersectionObserver, jo libra të jashtme).
export default function Counter({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parse(value);
  const [display, setDisplay] = useState(parsed ? format(0, parsed) : value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(t < 1 ? format(parsed.target * eased, parsed) : value);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <span ref={ref}>{display}</span>;
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PHONE } from "@/lib/site";

type NavLink = { label: string; href: string };

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

export default function Header({ services }: { services: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/95 text-white backdrop-blur-xl">
      {/* Shiriti i besimit */}
      <div className="border-b border-white/[0.07]">
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between px-4 text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-stone-500 sm:px-6">
          <span className="hidden sm:block">Licensed &amp; Insured — NYC Roofing Contractor</span>
          <span className="sm:hidden">Licensed &amp; Insured</span>
          <div className="flex items-center gap-6">
            <span className="hidden md:block">Free Inspection · 25+ Yrs Warranty</span>
            <span className="hidden items-center gap-1.5 text-amber sm:flex">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber" />
              24/7 Emergency
            </span>
            <a href={TEL} className="text-brand-400 transition hover:text-white">{PHONE}</a>
          </div>
        </div>
      </div>

      {/* Navigimi kryesor */}
      <div className="border-b border-white/[0.07]">
        <div className="mx-auto flex h-[74px] max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-6">
          <Link
            href="/"
            aria-label="Roof On — Home"
            onClick={() => setOpen(false)}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <Image
              src="/img/roofon-icon.png"
              alt=""
              width={112}
              height={109}
              priority
              className="h-9 w-auto"
            />
            <span className="display text-[21px] leading-none tracking-wide text-brand-400">
              ROOF <span className="text-brand-600 transition group-hover:text-brand-400">ON</span>
            </span>
          </Link>

          {/* Desktop */}
          <nav className="hidden items-center gap-7 lg:flex">
            {[
              { label: "Home", href: "/" },
              { label: "About", href: "/about-us/" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative py-2 text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-stone-300 transition hover:text-white"
              >
                {l.label}
                <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand-500 transition group-hover:scale-x-100" />
              </Link>
            ))}

            <div className="group relative">
              <Link
                href="/services/"
                className="relative flex items-center gap-1.5 py-2 text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-stone-300 transition group-hover:text-white"
              >
                Services
                <svg width="9" height="6" viewBox="0 0 10 6" fill="none" aria-hidden className="transition group-hover:rotate-180">
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand-500 transition group-hover:scale-x-100" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 pt-5 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="grain overflow-hidden border border-white/10 bg-ink-soft shadow-2xl shadow-black/60">
                  <div className="grid grid-cols-2 gap-px bg-white/[0.06] p-px">
                    {services.map((s, i) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="group/item flex items-center justify-between gap-3 bg-ink-soft px-5 py-4 text-[13px] font-bold text-stone-300 transition hover:bg-brand-600 hover:text-white"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-display text-xs text-stone-600 transition group-hover/item:text-white/60">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {s.label}
                        </span>
                        <span aria-hidden className="opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100">→</span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/services/"
                    className="block bg-brand-600 px-6 py-4 text-center text-xs font-extrabold uppercase tracking-[0.24em] text-white transition hover:bg-brand-500"
                  >
                    View All Services →
                  </Link>
                </div>
              </div>
            </div>

            {[
              { label: "Gallery", href: "/gallery/" },
              { label: "Blog", href: "/blog/" },
              { label: "Contact", href: "/contact-us/" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative py-2 text-[13.5px] font-extrabold uppercase tracking-[0.12em] text-stone-300 transition hover:text-white"
              >
                {l.label}
                <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand-500 transition group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={TEL}
              className="btn-cut hidden items-center gap-3 bg-brand-600 py-3 pl-5 pr-7 text-sm font-extrabold text-white transition hover:bg-brand-500 sm:flex"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z" />
              </svg>
              {PHONE}
            </a>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-white lg:hidden"
              onClick={() => setOpen(!open)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                {open ? (
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                ) : (
                  <path d="M3 5.5h14M3 10h14M3 14.5h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile */}
        {open && (
          <nav className="grain max-h-[calc(100vh-111px)] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-28 pt-4 lg:hidden">
            <Link href="/" className="display block py-3.5 text-3xl text-white" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/about-us/" className="display block py-3.5 text-3xl text-white" onClick={() => setOpen(false)}>About</Link>
            <button
              type="button"
              className="display flex w-full items-center justify-between py-3.5 text-3xl text-white"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
              <span className={`text-brand-500 transition ${servicesOpen ? "rotate-45" : ""}`}>
                <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            {servicesOpen && (
              <div className="mb-3 ml-1 border-l-2 border-brand-600/50 pl-5">
                <Link href="/services/" className="block py-2.5 text-[15px] font-bold text-stone-400" onClick={() => setOpen(false)}>
                  All Services
                </Link>
                {services.map((s) => (
                  <Link key={s.href} href={s.href} className="block py-2.5 text-[15px] font-bold text-stone-400 transition hover:text-white" onClick={() => setOpen(false)}>
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
            <Link href="/gallery/" className="display block py-3.5 text-3xl text-white" onClick={() => setOpen(false)}>Gallery</Link>
            <Link href="/blog/" className="display block py-3.5 text-3xl text-white" onClick={() => setOpen(false)}>Blog</Link>
            <Link href="/contact-us/" className="display block py-3.5 text-3xl text-white" onClick={() => setOpen(false)}>Contact</Link>
            <a href={TEL} className="btn-cut mt-6 block bg-brand-600 px-6 py-4 text-center text-lg font-extrabold text-white">
              Call &amp; Text {PHONE}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

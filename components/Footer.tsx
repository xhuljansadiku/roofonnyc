import Link from "next/link";
import Image from "next/image";
import { PHONE, SITE_NAME } from "@/lib/site";

type NavLink = { label: string; href: string };

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

export default function Footer({ services, locations }: { services: NavLink[]; locations: NavLink[] }) {
  return (
    <footer className="grain relative overflow-hidden border-t border-white/[0.07] bg-ink text-stone-400">
      <div aria-hidden className="bg-blueprint absolute inset-0" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Kolonat */}
        <div className="grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src="/img/roofon-icon.png"
                alt=""
                width={112}
                height={109}
                className="h-12 w-auto"
              />
              <span className="display text-[26px] leading-none tracking-wide text-brand-400">
                ROOF <span className="text-brand-600">ON</span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-7">
              NYC Roofing &amp; Waterproofing Experts. Family-owned, licensed &amp; insured roofing
              contractors serving New York City.
            </p>
            <a
              href={TEL}
              className="btn-cut mt-7 inline-flex items-center gap-3 bg-brand-600 px-7 py-3.5 text-sm font-extrabold text-white transition hover:bg-brand-500"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.24 1z" />
              </svg>
              {PHONE}
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className="display mb-6 text-lg text-white">Services</h3>
            <ul className="space-y-3 text-[15px] font-semibold">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="transition hover:text-brand-400">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="display mb-6 text-lg text-white">Service Areas</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-[15px] font-semibold">
              {locations.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-brand-400">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="display mb-6 text-lg text-white">Company</h3>
            <ul className="space-y-3 text-[15px] font-semibold">
              <li><Link href="/about-us/" className="transition hover:text-brand-400">About Us</Link></li>
              <li><Link href="/gallery/" className="transition hover:text-brand-400">Gallery</Link></li>
              <li><Link href="/blog/" className="transition hover:text-brand-400">Blog</Link></li>
              <li><Link href="/contact-us/" className="transition hover:text-brand-400">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-6 text-[11px] font-extrabold uppercase tracking-[0.18em] text-stone-600 sm:flex-row sm:px-6">
          <span>© {new Date().getFullYear()} {SITE_NAME}, NYC Roofing &amp; Waterproofing Experts</span>
          <span>Licensed &amp; Insured · Free Inspection · 25+ Yrs Warranty</span>
        </div>
        <p className="mx-auto max-w-[1400px] px-4 pb-6 text-center text-[11px] font-extrabold uppercase tracking-[0.18em] text-stone-600 sm:px-6">
          Designed &amp; Developed by{" "}
          <a
            href="https://illyrianpixel.com/"
            target="_blank"
            rel="noopener"
            className="text-stone-400 transition hover:text-brand-400"
          >
            Illyrian Pixel
          </a>
        </p>
      </div>
    </footer>
  );
}

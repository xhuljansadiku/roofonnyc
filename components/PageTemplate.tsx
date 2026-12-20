import Link from "next/link";
import { PageContent, Widget, localizeUrl, servicePages, locationPages, plainText } from "@/lib/content";
import { PHONE } from "@/lib/site";
import { allAreas } from "@/lib/areas";
import { getServiceGallery, getServiceGalleryLabel } from "@/lib/service-gallery";
import WidgetRenderer from "./WidgetRenderer";
import CtaBanner from "./CtaBanner";
import Marquee from "./Marquee";
import RelatedLinks from "./RelatedLinks";
import BeforeAfterGallery from "./BeforeAfterGallery";
import { fixedPhotoSrc } from "./Photo";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

// Nxjerr hero-n nga fillimi i widget-eve: H1 + nëntitull + badges besimi
function splitHero(widgets: Widget[]): { h1?: string; sub?: string; badges?: string[]; rest: Widget[] } {
  const rest = [...widgets];
  let h1: string | undefined;
  let sub: string | undefined;
  let badges: string[] | undefined;

  const clean = (t?: string) => plainText((t || "").replace(/<br\s*\/?>/gi, " ").replace(/\s+/g, " "));
  const peek = (): Widget | undefined => rest[0];

  const first = peek();
  if (first && first.widget === "heading") {
    rest.shift();
    h1 = clean(first.text);
    // brand i shkurtër ("Roof On") i ndjekur nga titulli i vërtetë → mbaj vetëm titullin
    const second = peek();
    if (
      second &&
      second.widget === "heading" &&
      h1.split(" ").length <= 2 &&
      clean(second.text).length > h1.length
    ) {
      rest.shift();
      h1 = clean(second.text);
    }
    // nëntitull: heading i shkurtër ose paragraf i shkurtër
    const next = peek();
    if (next && next.widget === "heading" && clean(next.text).length < 80) {
      rest.shift();
      sub = clean(next.text);
    } else if (next && next.widget === "text-editor") {
      const plain = clean((next.html || "").replace(/<[^>]+>/g, " "));
      if (plain.length > 0 && plain.length < 260) {
        rest.shift();
        sub = plain;
      }
    }
    // badges: rresht "Free Inspection - Free Estimate - ..." (si sub ose si widget pasues)
    const tryBadges = (t: string): string[] | null => {
      const parts = t.split(/\s+[-·|]\s+/).map((s) => s.trim()).filter(Boolean);
      return parts.length >= 3 && parts.every((p) => p.length < 40) ? parts : null;
    };
    if (sub) {
      const b = tryBadges(sub);
      if (b) {
        badges = b;
        sub = undefined;
      }
    }
    if (!badges) {
      const after = peek();
      if (after && after.widget === "text-editor") {
        const plain = clean((after.html || "").replace(/<[^>]+>/g, " "));
        const b = plain.length < 260 ? tryBadges(plain) : null;
        if (b) {
          rest.shift();
          badges = b;
        }
      }
    }
    // hiq butonat CTA të dyfishtë menjëherë pas heros (hero-ja i ka të vetët)
    while (rest[0] && rest[0].widget === "button") rest.shift();
  }
  return { h1, sub, badges, rest };
}

// Fjala e fundit e H1 me theks të kuq
function splitTitle(t: string): { head: string; tail: string } {
  const words = t.split(" ");
  if (words.length < 4) return { head: t, tail: "" };
  return { head: words.slice(0, -1).join(" "), tail: words[words.length - 1] };
}

export default function PageTemplate({
  page,
  fallbackH1,
  breadcrumb,
}: {
  page: PageContent;
  fallbackH1: string;
  breadcrumb?: string;
}) {
  const widgets = page.elementor ?? [];
  const { h1, sub, badges, rest } = splitHero(widgets);
  const img = localizeUrl(page.featured_image);
  const isHome = page.url === "/home/" || page.url === "/";
  const title = plainText(h1 || fallbackH1);
  const { head, tail } = splitTitle(title);
  const marqueeItems = servicePages().map((s) => plainText(s.title));

  const isServicePage = servicePages().some((s) => s.url === page.url);
  const isLocationPage = locationPages().some((l) => l.url === page.url);
  const serviceSlug = page.url.replace("/services/", "").replaceAll("/", "");
  const galleryImages = isServicePage ? getServiceGallery(serviceSlug) : [];
  const galleryLabel = isServicePage ? getServiceGalleryLabel(serviceSlug) : undefined;
  const related = isServicePage
    ? {
        kicker: "Explore More",
        title: "More Services You Might Need",
        items: servicePages()
          .filter((s) => s.url !== page.url)
          .map((s) => ({ label: plainText(s.title), href: s.url })),
      }
    : isLocationPage
      ? {
          kicker: "Coverage",
          title: "We Also Cover These Areas",
          items: allAreas().filter((a) => a.href !== page.url),
        }
      : null;

  return (
    <>
      {/* ============ HERO — kompakte, brenda një ekrani ============ */}
      <section className="grain relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-0 h-[380px] w-[520px] rounded-full bg-brand-700/20 blur-[120px]"
        />

        <div className="relative mx-auto flex max-w-[1400px] items-center px-4 py-12 sm:px-6 lg:min-h-[560px] lg:py-16">
          <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0">
              {!isHome && (
                <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
                  <Link href="/" className="transition hover:text-white">Home</Link>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
                    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <span className="text-stone-300">{breadcrumb || fallbackH1}</span>
                </nav>
              )}

              <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                </svg>
                NYC Roofing &amp; Waterproofing Experts
              </p>

              <h1 className="display mt-5 break-words text-[clamp(1.6rem,4.6vw,4.25rem)] text-white">
                {head}
                {tail && <span className="text-brand-500"> {tail}</span>}
              </h1>

              {sub && <p className="mt-5 max-w-xl text-lg leading-8 text-stone-400">{sub}</p>}

              {badges && (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  {badges.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-stone-300">
                      <span className="flex h-5 w-5 items-center justify-center bg-brand-600">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white">
                          <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={TEL}
                  className="btn-cut bg-brand-600 px-8 py-4 text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
                >
                  Call &amp; Text {PHONE}
                </a>
                <Link href="/contact-us/" className="group flex items-center gap-2.5 text-base font-extrabold text-white">
                  <span className="border-b-2 border-brand-600 pb-0.5 transition group-hover:border-white">
                    Get Free Inspection
                  </span>
                  <span aria-hidden className="text-brand-500 transition group-hover:translate-x-1.5">→</span>
                </Link>
              </div>
            </div>

            {img && (
              <div className="relative hidden lg:block">
                <div aria-hidden className="absolute -left-4 -top-4 h-16 w-16 border-l-4 border-t-4 border-brand-600" />
                <div aria-hidden className="absolute -bottom-4 -right-4 h-16 w-16 border-b-4 border-r-4 border-white/20" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fixedPhotoSrc(img)} alt={title} className="relative mx-auto max-h-[400px] w-auto object-contain" />
              </div>
            )}
          </div>
        </div>

        <Marquee items={marqueeItems} />
      </section>

      <WidgetRenderer widgets={rest} />

      {galleryImages.length > 0 && (
        <section className="grain relative overflow-hidden bg-ink py-20">
          <div aria-hidden className="bg-blueprint absolute inset-0" />
          <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                </svg>
                Our Work
              </p>
              <h2 className="display mt-4 text-4xl text-white sm:text-5xl">Recent {galleryLabel} Projects</h2>
              <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            </div>

            <BeforeAfterGallery images={galleryImages} initialCount={6} />
          </div>
        </section>
      )}

      {related && <RelatedLinks kicker={related.kicker} title={related.title} items={related.items} />}
      <CtaBanner />
    </>
  );
}

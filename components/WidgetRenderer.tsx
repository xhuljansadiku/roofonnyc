import { Widget, localizeUrl, localizeHtml, getAltText, plainText } from "@/lib/content";
import { PHONE } from "@/lib/site";
import { GALLERY_IMAGES } from "@/lib/gallery";
import GhlForm from "./GhlForm";
import Lightbox from "./Lightbox";
import Photo from "./Photo";

// ---- ndihmës ----

const telHref = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;

function altFor(w: { src?: string; alt?: string }): string {
  if (w.alt) return w.alt;
  if (w.src) {
    const fromDb = getAltText(w.src);
    if (fromDb) return fromDb;
    // fallback: emri i skedarit i lexueshëm — zëvendësohet me alt të kuruar në fazën e alt text
    const base = w.src.split("/").pop() || "";
    return base.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").trim();
  }
  return "";
}

function isGhlHtml(html?: string): boolean {
  return !!html && html.includes("leadconnectorhq.com/widget/form");
}
function isMapHtml(html?: string): boolean {
  return !!html && html.includes("google.com/maps/embed");
}
function extractIframeSrc(html: string): string | undefined {
  const m = html.match(/src="([^"]+)"/);
  return m ? m[1] : undefined;
}
function cleanHeading(t?: string): string {
  return plainText((t || "").replace(/<br\s*\/?>/gi, " "));
}

function Kicker({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.3em] text-brand-600">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      {text}
    </p>
  );
}

// Grupon widget-et në seksione: çdo heading h2 hap seksion të ri
type Section = { heading?: Widget; kicker?: Widget; widgets: Widget[] };

function toSections(widgets: Widget[]): Section[] {
  const sections: Section[] = [{ widgets: [] }];
  for (let i = 0; i < widgets.length; i++) {
    const w = widgets[i];
    const next = widgets[i + 1];
    // dedup: heading i njëjtë dy herë radhazi (efekt hover i temës së vjetër)
    if (
      w.widget === "heading" &&
      next &&
      next.widget === "heading" &&
      cleanHeading(w.text).toLowerCase() === cleanHeading(next.text).toLowerCase()
    ) {
      continue;
    }
    if (w.widget === "heading" && (w.tag === "h2" || !w.tag)) {
      const prev = sections[sections.length - 1];
      let kicker: Widget | undefined;
      const lastW = prev.widgets[prev.widgets.length - 1];
      if (lastW && lastW.widget === "heading" && (lastW.text || "").length < 40) {
        kicker = prev.widgets.pop();
      }
      sections.push({ heading: w, kicker, widgets: [] });
    } else {
      sections[sections.length - 1].widgets.push(w);
    }
  }
  return sections.filter((s) => s.heading || s.widgets.length);
}

// ---- widget i vetëm ----

function RenderWidget({ w, dark }: { w: Widget; dark?: boolean }) {
  switch (w.widget) {
    case "heading": {
      const text = cleanHeading(w.text);
      if (!text) return null;
      return (
        <h3 className={`display mt-12 text-2xl ${dark ? "text-white" : "text-stone-900"}`}>{text}</h3>
      );
    }
    case "text-editor":
      if (!w.html) return null;
      return (
        <div
          className={`prose-migrated ${dark ? "text-stone-300" : "text-stone-600"}`}
          dangerouslySetInnerHTML={{ __html: localizeHtml(w.html) }}
        />
      );
    case "button": {
      const text = (w.text || "").trim();
      if (!text) return null;
      const href = !w.link || w.link === "#" ? telHref : localizeHtml(w.link);
      return (
        <a
          href={href}
          className="btn-cut group my-6 inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-1 hover:bg-brand-500"
        >
          {text}
          <span aria-hidden className="transition group-hover:translate-x-1.5">→</span>
        </a>
      );
    }
    case "image": {
      const src = localizeUrl(w.src);
      if (!src) return null;
      return (
        <Photo
          sizes="(max-width: 1400px) 100vw, 1400px"
          src={src}
          alt={altFor(w)}
          loading="lazy"
          className="my-6 max-h-[520px] w-full object-cover [clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,0_100%)]"
        />
      );
    }
    case "html": {
      if (isGhlHtml(w.html)) return <GhlForm />;
      if (isMapHtml(w.html)) {
        const src = extractIframeSrc(w.html!);
        if (!src) return null;
        return (
          <div className="my-6 overflow-hidden border border-stone-200 grayscale transition duration-500 hover:grayscale-0">
            <iframe src={src} title="Roof On location map" className="h-[440px] w-full" loading="lazy" />
          </div>
        );
      }
      return null; // HTML dekorativ i temës së vjetër
    }
    case "shortcode":
      // Trustindex (Google reviews live) — lidhet në fazën e testimonials
      return null;
    case "gallery":
      // Elementor gallery widget — imazhet origjinale s'u kapën në ekstraktim, përdor foto reale projektesh
      return (
        <Lightbox
          images={GALLERY_IMAGES}
          className="my-10 grid grid-cols-2 gap-3 md:grid-cols-3"
          aspect="aspect-square"
        />
      );
    case "icon-box":
    case "image-box": {
      if (!w.title && !w.description) return null;
      const src = localizeUrl(w.src);
      return (
        <div className="group relative border border-stone-200 bg-white p-8 transition duration-300 hover:border-ink hover:bg-ink">
          <div aria-hidden className="absolute right-0 top-0 h-0 w-0 border-l-[22px] border-t-[22px] border-l-transparent border-t-brand-600 opacity-0 transition group-hover:opacity-100" />
          {src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={altFor(w)} loading="lazy" className="mb-6 h-14 w-14 object-contain transition group-hover:brightness-0 group-hover:invert" />
          )}
          <h3 className="display text-xl text-stone-900 transition group-hover:text-white">{plainText(w.title)}</h3>
          {w.description && (
            <p className="mt-3 text-[15px] leading-7 text-stone-600 transition group-hover:text-stone-400">
              {plainText(w.description)}
            </p>
          )}
        </div>
      );
    }
    case "counter":
      return (
        <div className="border-l-4 border-brand-600 py-2 pl-7">
          <div className="display text-6xl text-white lg:text-7xl">
            {w.prefix}
            {w.number}
            {w.suffix}
          </div>
          {w.title && (
            <div className="mt-3 text-xs font-extrabold uppercase tracking-[0.2em] text-stone-500">{plainText(w.title)}</div>
          )}
        </div>
      );
    case "testimonial":
      if (!w.content) return null;
      return (
        <figure className="border border-stone-200 bg-white p-8">
          <div aria-hidden className="display mb-4 text-6xl leading-none text-brand-600">&ldquo;</div>
          <blockquote className="text-stone-600" dangerouslySetInnerHTML={{ __html: localizeHtml(w.content) }} />
          {w.name && (
            <figcaption className="mt-5 text-sm font-extrabold uppercase tracking-[0.12em] text-stone-900">
              {w.name}
            </figcaption>
          )}
        </figure>
      );
    case "accordion":
    case "toggle":
    case "nested-accordion": {
      if (!w.items || !w.items.length) return null;
      return (
        <div className="my-10 border-t border-stone-200">
          {w.items.map((item, i) =>
            item.title ? (
              <details key={i} className="faq group border-b border-stone-200 py-6 transition open:bg-white open:px-6">
                <summary className="flex items-center justify-between gap-5">
                  <span className="flex items-baseline gap-5">
                    <span className="display text-sm text-stone-400">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-lg text-stone-900">{plainText(item.title)}</span>
                  </span>
                  <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-white transition group-open:bg-brand-600">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                {item.html && (
                  <div
                    className="prose-migrated mt-5 max-w-3xl pl-0 text-[15px] text-stone-600 sm:pl-12"
                    dangerouslySetInnerHTML={{ __html: localizeHtml(item.html) }}
                  />
                )}
              </details>
            ) : null,
          )}
        </div>
      );
    }
    case "image-carousel":
    case "image-gallery": {
      if (!w.images || !w.images.length) return null;
      const images = w.images
        .map((im) => ({ src: localizeUrl(im.src), alt: im.alt || altFor(im) }))
        .filter((im): im is { src: string; alt: string } => !!im.src);
      if (!images.length) return null;
      return <Lightbox images={images} className="my-10 grid grid-cols-2 gap-3 md:grid-cols-3" />;
    }
    case "icon-list":
      if (!w.items || !w.items.length) return null;
      return (
        <ul className="my-7 grid gap-2.5 sm:grid-cols-2">
          {w.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 border border-stone-200 bg-white px-5 py-3.5 text-[15px] font-bold text-stone-700 transition hover:border-brand-600">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="mt-0.5 shrink-0 text-brand-600">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item.link ? (
                <a href={localizeHtml(item.link)} className="transition hover:text-brand-700">{plainText(item.text)}</a>
              ) : (
                plainText(item.text)
              )}
            </li>
          ))}
        </ul>
      );
    case "video": {
      if (!w.url) return null;
      const yt = w.url.match(/(?:youtu\.be\/|v=)([\w-]+)/);
      if (!yt) return null;
      return (
        <div className="my-10 overflow-hidden">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${yt[1]}`}
            title="Video"
            className="aspect-video w-full"
            allowFullScreen
            loading="lazy"
          />
        </div>
      );
    }
    default: {
      const html = w.html || w.editor;
      if (typeof html === "string" && html.trim()) {
        return (
          <div className="prose-migrated text-stone-600" dangerouslySetInnerHTML={{ __html: localizeHtml(html) }} />
        );
      }
      if (w.title || w.description) {
        return (
          <div>
            {w.title && <h3 className="display text-xl text-stone-900">{w.title}</h3>}
            {w.description && <p className="mt-2 text-stone-600">{w.description}</p>}
          </div>
        );
      }
      return null;
    }
  }
}

// runs të njëpasnjëshme kartash → grid
function RenderRun({ widgets, dark }: { widgets: Widget[]; dark?: boolean }) {
  const out: React.ReactNode[] = [];
  let i = 0;
  const GRID_KINDS = new Set(["icon-box", "image-box", "counter", "testimonial"]);
  while (i < widgets.length) {
    const w = widgets[i];
    if (GRID_KINDS.has(w.widget)) {
      const run: Widget[] = [];
      const kind = w.widget;
      while (i < widgets.length && widgets[i].widget === kind) run.push(widgets[i++]);
      out.push(
        <div
          key={`grid-${i}`}
          className={`my-12 grid gap-6 sm:grid-cols-2 ${run.length >= 3 ? "lg:grid-cols-3" : ""} ${run.length >= 4 && kind === "counter" ? "lg:grid-cols-4" : ""} ${kind === "icon-box" || kind === "image-box" ? "gap-4" : ""}`}
        >
          {run.map((rw, j) => (
            <RenderWidget key={j} w={rw} dark={dark} />
          ))}
        </div>,
      );
    } else {
      out.push(<RenderWidget key={i} w={w} dark={dark} />);
      i++;
    }
  }
  return <>{out}</>;
}

export default function WidgetRenderer({ widgets }: { widgets: Widget[] }) {
  const sections = toSections(widgets);
  let lightIndex = 0;
  let sectionNo = 0;

  return (
    <>
      {sections.map((s, i) => {
        const isDark = s.widgets.filter((w) => w.widget === "counter").length >= 2;
        const images = s.widgets.filter((w) => w.widget === "image");
        const nonImages = s.widgets.filter((w) => w.widget !== "image");
        const isSplit =
          !isDark &&
          images.length === 1 &&
          nonImages.length >= 1 &&
          nonImages.every((w) => ["text-editor", "button", "heading", "icon-list"].includes(w.widget));

        if (!isDark) lightIndex++;
        const zebra = lightIndex % 2 === 0;
        const headingText = cleanHeading(s.heading?.text);
        if (headingText) sectionNo++;
        const no = String(sectionNo).padStart(2, "0");

        // Header i seksionit: numër gjigant + kicker + titull Anton
        const sectionHeader = headingText ? (
          <div className="reveal relative mb-4">
            <span aria-hidden className={`display pointer-events-none absolute -top-8 right-0 select-none text-[7rem] leading-none ${isDark ? "text-white/[0.04]" : "text-stone-900/[0.05]"} lg:text-[10rem]`}>
              {no}
            </span>
            <Kicker text={s.kicker?.text} />
            <h2 className={`display mt-4 max-w-3xl text-4xl sm:text-5xl ${isDark ? "text-white" : "text-stone-900"}`}>
              {headingText}
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>
        ) : null;

        if (isDark) {
          return (
            <section key={i} className="grain relative overflow-hidden bg-ink">
              <div aria-hidden className="bg-blueprint absolute inset-0" />
              <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6">
                {sectionHeader}
                <RenderRun widgets={s.widgets} dark />
              </div>
            </section>
          );
        }

        if (isSplit) {
          const imgFirst = lightIndex % 2 === 0;
          const img = images[0];
          const src = localizeUrl(img.src);
          return (
            <section key={i} className={zebra ? "bg-white" : "bg-paper"}>
              <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2">
                <div className={`reveal ${imgFirst ? "lg:order-2" : ""}`}>
                  {sectionHeader}
                  <RenderRun widgets={nonImages} />
                </div>
                <div className={`reveal ${imgFirst ? "lg:order-1" : ""}`}>
                  {src && (
                    <div className="relative">
                      <div aria-hidden className={`absolute -top-6 h-24 w-24 border-t-4 border-brand-600 ${imgFirst ? "-left-6 border-l-4" : "-right-6 border-r-4"}`} />
                      <Photo
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        src={src}
                        alt={altFor(img)}
                        loading="lazy"
                        className="relative w-full object-cover [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={i} className={zebra ? "bg-white" : "bg-paper"}>
            <div className="reveal mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
              {sectionHeader}
              <div className="[&>.prose-migrated]:max-w-3xl">
                <RenderRun widgets={s.widgets} />
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

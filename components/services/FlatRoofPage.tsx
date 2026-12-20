import Link from "next/link";
import { PHONE } from "@/lib/site";
import { servicePages, plainText } from "@/lib/content";
import { getServiceGallery } from "@/lib/service-gallery";
import GhlForm from "../GhlForm";
import CtaBanner from "../CtaBanner";
import RelatedLinks from "../RelatedLinks";
import BeforeAfterGallery from "../BeforeAfterGallery";
import Marquee from "../Marquee";
import Photo from "../Photo";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;
const BADGES = ["Free Inspection", "Free Estimate", "25+ Years Warranty", "Licensed & Insured"];

const SERVICES = [
  {
    title: "Professional Flat Roof Installation",
    text: "Precise surface preparation, slope design, and insulation setup before applying the roofing membrane, sealed and welded for a smooth, watertight surface that resists leaks and heat damage for years.",
    points: ["Proper slope design", "Heat-welded seams", "Full waterproof sealing"],
    icon: (
      <path d="M4 21V10l8-6 8 6v11M4 21h16M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Flat Roof Repair & Restoration",
    text: "We locate leaks, damaged seams, or worn areas and fix them with reinforced membranes and sealing compounds, strengthening your existing roof without a full rebuild.",
    points: ["Leak tracing and sealing", "Surface re-coating", "Structural reinforcement"],
    icon: (
      <path d="M11 3L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Roof Replacement for Aging Structures",
    text: "For roofs showing extensive wear, we remove the compromised layers, re-insulate, and redesign drainage to prevent pooling or leaks while keeping the structure fully covered.",
    points: ["Full tear-off and rebuild", "Increased insulation", "Slope and drainage adjustment"],
    icon: (
      <path d="M3 12l9-9 9 9M5 10v10h14V10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Preventive Maintenance & Inspections",
    text: "We clean out debris, re-seal joints, and inspect drainage points to keep your roof in the best possible condition all year round, catching costly issues before they start.",
    points: ["Seasonal inspections", "Seal and joint inspections", "Cleaning of drainage"],
    icon: (
      <path d="M9 11l2 2 4-4M12 3l8 3.6v4.9c0 4.7-3.2 7.9-8 9-4.8-1.1-8-4.3-8-9V6.6L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

const REASONS = [
  { title: "Licensed, Certified & Insured", text: "Years of experience in residential and commercial roofing work." },
  { title: "Local NYC Expertise", text: "We know how to navigate NYC weather patterns, architecture, and building codes." },
  { title: "Premium Materials", text: "Top brands: GAF, Firestone, Duro-Last, Carlisle, and Johns Manville." },
  { title: "Transparent Pricing", text: "Upfront quotes with no hidden charges." },
  { title: "Precise Project Management", text: "On-time completion with clean, safe worksites." },
  { title: "Eco-Friendly Systems", text: "Energy-efficient materials designed to lower your energy bills." },
  { title: "100% Satisfaction Guarantee", text: "Backed by strong warranties and long-term service support." },
];

const FAQ = [
  {
    q: "How long does a typical flat roof last in NYC?",
    a: "A well-installed and properly maintained flat roof in NYC can last between 20 to 30 years. Its lifespan depends on material quality, drainage, and how regularly you schedule maintenance and inspections.",
  },
  {
    q: "What are the most affordable flat roof options?",
    a: "Modified bitumen and EPDM are generally the most cost-effective choices, offering strong weather resistance and easy maintenance for both homes and businesses in Brooklyn.",
  },
  {
    q: "How quick can you fix a leaky flat roof in Brooklyn?",
    a: "The majority of leaks are repaired a few hours after inspection. For major damage, we offer day-and-night temporary sealing and then permanent waterproofing to protect your home.",
  },
  {
    q: "Are flat roofs supposed to be maintained and cleaned regularly?",
    a: "Yes, flat roofs must be cleaned and inspected a minimum of twice a year. Regular maintenance avoids water accumulation, debris blockage, and premature wear, ultimately lengthening your roof's lifespan.",
  },
  {
    q: "Can flat roof services make my home more energy-efficient?",
    a: "Yes, modern flat roofing systems use reflective membranes and better insulation to keep heat out in summer and in during winter, which shows up directly on your energy bills.",
  },
];

function Check() {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand-600">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden className="text-white">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Kicker({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.28em] text-brand-500">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 18L12 6l9 12" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      {text}
    </p>
  );
}

export default function FlatRoofPage() {
  const gallery = getServiceGallery("flat-roof-installation-repair");
  const related = servicePages()
    .filter((s) => s.url !== "/services/flat-roof-installation-repair/")
    .map((s) => ({ label: plainText(s.title), href: s.url }));

  return (
    <>
      {/* ============ HERO  foto reale, full-bleed ============ */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Photo
            sizes="(max-width: 768px) 150vw, 100vw"
            fetchPriority="high"
            src="/img/Flat%20Roof%20Installation%20&%20Repair/20260427_153432.jpg"
            alt="Roof On crew completing a flat roof installation on a Brooklyn building"
            className="h-full w-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/50 to-transparent" />
        </div>

        <div className="relative mx-auto flex max-w-[1400px] min-w-0 flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:min-h-[86vh] lg:pb-24 lg:pt-40">
          <nav aria-label="Breadcrumb" className="reveal mb-6 flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="text-stone-300">Flat Roof Installation &amp; Repair</span>
          </nav>

          <div className="reveal min-w-0 max-w-2xl">
            <Kicker text="Flat Roof Specialists, Brooklyn, NY" />
            <h1 className="display mt-5 break-words text-[clamp(1.7rem,5.5vw,4.75rem)] text-white">
              Flat Roof Installation
              <br />
              <span className="text-brand-500">&amp; Repair</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
              Solutions that make your roof last longer, perform better, and keep your home protected.
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {BADGES.map((b) => (
                <li key={b} className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-stone-300">
                  <Check />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={TEL}
                className="btn-cut bg-brand-600 px-9 py-[18px] text-base font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
              >
                Call &amp; Text {PHONE}
              </a>
              <a href="#quote" className="group flex items-center gap-2.5 text-base font-extrabold text-white">
                <span className="border-b-2 border-brand-600 pb-0.5 transition group-hover:border-white">
                  Get Free Inspection
                </span>
                <span aria-hidden className="text-brand-500 transition group-hover:translate-x-1.5">→</span>
              </a>
            </div>
          </div>
        </div>

        <Marquee items={BADGES} />
      </section>

      {/* ============ ABOUT ============ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:py-32">
          <div className="reveal relative order-2 lg:order-1">
            <div aria-hidden className="absolute -left-5 -top-5 h-20 w-20 border-l-4 border-t-4 border-brand-600" />
            <Photo
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              src="/img/Flat%20Roof%20Installation%20&%20Repair/20260103_101955.jpg"
              alt="Flat roof installation project in Brooklyn, NY"
              className="relative w-full object-cover [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]"
            />
          </div>
          <div className="reveal order-1 lg:order-2">
            <Kicker text="Built for Brooklyn Roofs" />
            <h2 className="display mt-4 max-w-xl text-4xl text-stone-900 sm:text-5xl">
              A Well-Built Flat Roof Can Last Decades
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-7 max-w-xl text-[16px] leading-8 text-stone-600">
              Flat roofs are a staple of Brooklyn architecture. However, they demand specialized care to
              stay leak-free and energy-efficient. A poorly installed flat roof can start leaking in a
              year, and you don&rsquo;t want water pooling after heavy rainfall or stains creeping across
              your ceiling when the snow starts to melt.
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-8 text-stone-600">
              Roof On&rsquo;s flat roof services in Brooklyn are built around the real problems property
              owners face in this city. We&rsquo;re certified, licensed, and insured contractors
              who&rsquo;ve repaired, restored, and replaced hundreds of flat roofs across Brooklyn, from
              small brownstones in Park Slope to large commercial buildings near Downtown.
            </p>
            <a
              href={TEL}
              className="btn-cut mt-8 inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Schedule Inspection
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ SERVICES BREAKDOWN ============ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="What We Handle" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Our Comprehensive Flat Roof Services
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-7 max-w-2xl text-[15.5px] leading-7 text-stone-600">
              From installation to repair and maintenance, we handle everything your flat roof needs,
              every service designed to make your roof safer, stronger, and longer lasting.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.title} className="reveal group relative border border-stone-200 bg-white p-8 transition hover:border-ink hover:bg-ink">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-600 transition group-hover:text-brand-500">
                  {s.icon}
                </svg>
                <h3 className="display mt-5 text-xl text-stone-900 transition group-hover:text-white">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-7 text-stone-600 transition group-hover:text-stone-400">
                  {s.text}
                </p>
                <ul className="mt-5 flex flex-col gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[13px] font-bold text-stone-700 transition group-hover:text-stone-300">
                      <Check />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ RECENT PROJECTS ============ */}
      {gallery.length > 0 && (
        <section className="grain relative overflow-hidden bg-ink">
          <div aria-hidden className="bg-blueprint absolute inset-0" />
          <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
            <div className="reveal max-w-2xl">
              <Kicker text="Our Work" />
              <h2 className="display mt-4 text-4xl text-white sm:text-5xl">
                Recent Flat Roof Installation &amp; Repair Projects
              </h2>
              <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            </div>
            <BeforeAfterGallery images={gallery} initialCount={6} />
          </div>
        </section>
      )}

      {/* ============ WHY ROOF ON ============ */}
      <section className="grain relative overflow-hidden bg-ink">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="Why Roof On" />
            <h2 className="display mt-4 text-4xl text-white sm:text-5xl">
              What Sets Our Flat Roof Services Apart
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <ul className="mt-14 grid gap-4 sm:grid-cols-2">
            {REASONS.map((r) => (
              <li key={r.title} className="reveal flex items-start gap-4 border border-white/10 bg-ink-soft px-6 py-5">
                <Check />
                <div>
                  <div className="display text-base text-white">{r.title}</div>
                  <p className="mt-1.5 text-[14px] leading-6 text-stone-400">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap items-center gap-8">
            <a
              href={TEL}
              className="btn-cut inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Call Now
              <span aria-hidden>→</span>
            </a>
            <a
              href="https://www.google.com/maps?cid=18255031662204915150"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm font-bold text-stone-400 transition hover:text-white"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="text-brand-500">
                <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.6 6.8L12 16.9 5.8 20.4l1.6-6.8L2.2 9l6.9-.7L12 2z" />
              </svg>
              See our reviews on Google
              <span aria-hidden className="transition group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1000px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="FAQ" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <div className="mt-12 border-t border-stone-200">
            {FAQ.map((item, i) => (
              <details key={item.q} className="faq group border-b border-stone-200 py-6 transition open:bg-paper open:px-6">
                <summary className="flex items-center justify-between gap-5">
                  <span className="flex items-baseline gap-5">
                    <span className="display text-sm text-stone-400">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-lg text-stone-900">{item.q}</span>
                  </span>
                  <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-white transition group-open:bg-brand-600">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-5 max-w-3xl pl-0 text-[15px] leading-7 text-stone-600 sm:pl-12">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUOTE + MAP ============ */}
      <section id="quote" className="bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-28">
          <div className="mb-10 max-w-2xl">
            <Kicker text="Get Started" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Book Your Flat Roof Inspection
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-6 text-[15.5px] leading-7 text-stone-600">
              Call now or schedule your free estimate to see how Brooklyn&rsquo;s most reliable flat
              roofing experts can keep your property protected year-round.
            </p>
          </div>
          <GhlForm />
          <div className="mt-3 overflow-hidden border border-stone-200 grayscale transition duration-500 hover:grayscale-0">
            <iframe
              src="https://www.google.com/maps?q=530+83rd+St,+Brooklyn,+NY+11209,+United+States&output=embed"
              title="Roof On location map"
              className="h-[440px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <RelatedLinks kicker="Explore More" title="More Services You Might Need" items={related} />
      <CtaBanner />
    </>
  );
}

import Link from "next/link";
import { PHONE } from "@/lib/site";
import { GALLERY_IMAGES } from "@/lib/gallery";
import Marquee from "./Marquee";
import GhlForm from "./GhlForm";
import Counter from "./Counter";
import Lightbox from "./Lightbox";

const TEL = `tel:${PHONE.replace(/[^0-9+]/g, "")}`;
const U = "/wp-content/uploads/2025/10";

const BADGES = ["Free Inspection", "Free Maintenance", "25+ Years Warranty", "Licensed & Insured"];

const STATS = [
  { n: "2.5k", label: "Projects Completed Successfully" },
  { n: "84", label: "Professional Workers in Company" },
  { n: "12+", label: "Customers Benefit Every Day" },
  { n: "05", label: "Received Awards & Certifications" },
];

const SERVICES = [
  {
    title: "Maintenance & Repair",
    text: "Even the smallest roof issue can blow up into a massive one if not solved. We offer professional roof repair and maintenance services to detect issues before they lead to significant problems and get them repaired immediately. From sealing tiny leaks to replacing blown-out sections, we ensure your roof is strong, secure, and reliable throughout the year.",
    img: `${U}/Rectangle-414.webp`,
    href: "/services/roof-inspections-maintenance/",
  },
  {
    title: "Terrace Roofing",
    text: "Brooklyn NYC terraces are a joy—until water starts seeping in. We help homeowners keep their rooftop spaces dry, safe, and stylish with proper terrace roofing that actually works. Our team of roofing contractors ensures your terrace drains well, seals tight, and looks clean so you can relax up there without worrying about leaks.",
    img: `${U}/Rectangle-413.webp`,
    href: "/services/rooftop-deck-installation/",
  },
  {
    title: "Foundation Waterproofing Services",
    text: "Heavy rain and humidity can slowly eat away at your roof. Our waterproofing service creates a tight, protective layer that keeps water out for good. It's a simple step that makes a big difference—preventing leaks, mold, and damage while helping your roof handle whatever Brooklyn's weather brings.",
    img: `${U}/Group-38395.jpg`,
    href: "/services/waterproofing-services/",
  },
  {
    title: "Skylight & Hatches",
    text: "Skylights add light and life to a home, but only when they're properly installed. We fit and seal skylights and roof hatches that stay watertight through every season. You get brighter rooms, better airflow, and peace of mind knowing that bad weather won't ruin your ceiling or comfort.",
    img: `${U}/Rectangle-412.webp`,
    href: "/services/new-skylight-hatch-installation/",
  },
  {
    title: "Gutters & Metals",
    text: "Well-fitted gutters and metalwork are most important for healthy roofs. We fit, repair, and patch gutters, downspouts, and flashing to ensure water drains freely and prevents structural damage. Our professionals focus on accurate fitting and long-lasting work, and your house is leak-free and protected from foundation issues.",
    img: `${U}/Group-38396.jpg`,
    href: "/services/gutters-metals-installation/",
  },
];

const REASONS: { title: string; text: string; icon: React.ReactNode }[] = [
  {
    title: "Accredited",
    text: "Certified and trusted by industry standards.",
    icon: (
      <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Customer Satisfaction",
    text: "Your happiness is our top priority.",
    icon: (
      <path d="M12 20s-7-4.35-9.3-8.9C1.2 7.9 3 5 6 5c1.9 0 3.3 1 4 2.3.7-1.3 2.1-2.3 4-2.3 3 0 4.8 2.9 3.3 6.1C19 15.65 12 20 12 20z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Quality Material",
    text: "Built to last with premium products.",
    icon: (
      <path d="M12 3l8 3.6v5c0 5-3.4 8.4-8 9.4-4.6-1-8-4.4-8-9.4v-5L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Quick Response",
    text: "Fast service when you need it most.",
    icon: (
      <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    ),
  },
  {
    title: "Reliable Service",
    text: "Consistent quality you can count on.",
    icon: (
      <path d="M12 3l8 3.6v4.9c0 4.7-3.2 7.9-8 9-4.8-1.1-8-4.3-8-9V6.6L12 3zm-3.2 9.1l2.1 2.1L15.4 9.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Trained Workers",
    text: "Skilled experts for every project.",
    icon: (
      <path d="M4 21v-1a6 6 0 0112 0v1M10 12a4 4 0 100-8 4 4 0 000 8zm7 0a3.5 3.5 0 003.5-3.5M20 21v-1a5 5 0 00-3.3-4.7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

const PROCESS = [
  { n: "01", title: "Safety", icon: `${U}/Group-38390.png`, text: "We create a secure environment where everyone prioritizes their well-being and goes home safe." },
  { n: "02", title: "Quality", icon: `${U}/Group-38391.png`, text: "We build with meticulous craftsmanship, ensuring projects stand the test of time." },
  { n: "03", title: "Teamwork", icon: `${U}/Group-38392.png`, text: "We earn trust through honesty and ethical conduct in every interaction." },
  { n: "04", title: "Sustainability", icon: `${U}/Group-38393.png`, text: "We minimize our construction footprint and embrace eco-friendly practices for a greener future." },
];

// Koleksione reale before/after nga puna e Roof On (jo stock) — 2000×2000, ndarë vertikalisht më 50%.
const B2 = "/wp-content/uploads/2026/03";
const BEFORE_AFTER = [
  {
    src: `${B2}/Blank-2-Grids-Collage-6.png`,
    caption: "Flat Roof Coating",
    alt: "Worn flat roof compared to the same roof freshly coated, Brooklyn",
  },
  {
    src: `${B2}/Blank-2-Grids-Collage-1.png`,
    caption: "Full Roof Replacement",
    alt: "Roof stripped down to the deck compared to the finished new roof, Brooklyn",
  },
  {
    src: `${B2}/Blank-2-Grids-Collage-2.png`,
    caption: "Shingle Roof Repair",
    alt: "Torn-off shingle roof during work compared to the finished new shingle roof",
  },
];

// Zonat e mbulimit reale (18 faqe lokacioni) të grupuara sipas rajonit — shih content/pages/*-ny.json
const REGIONS: { name: string; areas: { label: string; href: string }[] }[] = [
  { name: "Brooklyn", areas: [{ label: "Brooklyn (HQ)", href: "/contact-us/" }] },
  {
    name: "Queens",
    areas: [
      { label: "Astoria", href: "/astoria-ny/" },
      { label: "Elmhurst", href: "/elmhurst-ny/" },
      { label: "Jamaica", href: "/jamaica-ny/" },
      { label: "Queens", href: "/queens-ny/" },
    ],
  },
  { name: "Manhattan", areas: [{ label: "Manhattan", href: "/manhattan-ny/" }] },
  { name: "Staten Island", areas: [{ label: "Staten Island", href: "/staten-island-ny/" }] },
  {
    name: "Long Island",
    areas: [
      { label: "Long Beach", href: "/long-beach-ny/" },
      { label: "Oceanside", href: "/oceanside-ny/" },
    ],
  },
  {
    name: "New Jersey",
    areas: [
      { label: "Jersey City", href: "/jersey-city-ny/" },
      { label: "Harrison", href: "/roof-installation-harrison-ny/" },
      { label: "Newark", href: "/roof-replacement-newark-ny/" },
    ],
  },
];

const FAQ = [
  {
    q: "How often should I check my Brooklyn roof?",
    a: "You should have your Brooklyn roof inspected twice a year—once prior to winter and again prior to summer. Brooklyn's weather fluctuations can lead to underlying damage, and regular inspections catch minor issues before they become expensive roof repairs or replacements.",
  },
  {
    q: "What roofing material bests suits NYC weather?",
    a: "For flat roofs, rubberized or membrane systems are best. For pitched roofs, tiles or shingles that are weather-resistant are best. The most important thing is to select materials that can withstand Brooklyn's blend of rain, heat, and snow without warping, leaking, or cracking.",
  },
  {
    q: "How long does a typical roof replacement last?",
    a: "Typically, most Brooklyn roof replacements on residential homes take one to three days, contingent on size, accessibility, and material. All our contractors map out every step with care to make sure there is minimal disruption and a clean, timely completion you can count on.",
  },
  {
    q: "Are your roofing contractors licensed and insured?",
    a: "Yes, all our roofers are fully licensed, insured, and trained to meet NYC's rigorous building code. That means your project is done safely, professionally, and with total accountability from start to finish.",
  },
  {
    q: "Do you provide emergency roof repair services in Brooklyn?",
    a: "Absolutely. We know roof problems don't wait for business hours, especially after storms or heavy rainfall. Our emergency roof repair team in Brooklyn is available 24/7 to stop leaks, secure damaged areas, and protect your home immediately.",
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

function Pin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-500">
      <path
        d="M12 21s7-6.1 7-11.5A7 7 0 105 9.5C5 14.9 12 21 12 21z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.7" />
    </svg>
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

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${U}/Group-38397.jpg`}
            alt="Rooftop deck installation overlooking the Manhattan skyline"
            className="h-full w-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/40 to-transparent" />
        </div>

        <div className="relative mx-auto flex max-w-[1400px] flex-col justify-end px-4 pb-16 pt-36 sm:px-6 lg:min-h-[92vh] lg:pb-24 lg:pt-48">
          <div className="max-w-2xl reveal">
            <Kicker text="Roof On — NYC Roofing & Construction Experts" />
            <h1 className="display mt-5 text-[clamp(2.6rem,6vw,5.25rem)] text-white">
              Best Quality Roofing
              <br />
              <span className="text-brand-500">Services</span> at Affordable Prices
            </h1>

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

          {/* Kartë statistike pezull mbi foto */}
          <div className="reveal absolute right-4 top-28 hidden border border-white/15 bg-ink/70 px-7 py-6 backdrop-blur-md sm:right-6 lg:block">
            <div className="display text-5xl text-white">2.5k+</div>
            <div className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-stone-400">
              Projects Completed
            </div>
          </div>
        </div>

        <Marquee items={BADGES} />
      </section>

      {/* ============ STATS ============ */}
      <section className="grain relative overflow-hidden bg-ink">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-8 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:py-20">
          {STATS.map((s) => (
            <div key={s.label} className="reveal border-l-4 border-brand-600 py-1 pl-6">
              <div className="display text-5xl text-white lg:text-6xl">
                <Counter value={s.n} />
              </div>
              <div className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-stone-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:py-32">
          <div className="reveal relative order-2 lg:order-1">
            <div aria-hidden className="absolute -left-5 -top-5 h-20 w-20 border-l-4 border-t-4 border-brand-600" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${U}/Rectangle-430.webp`}
              alt="Brooklyn home with a newly replaced roof"
              className="relative w-full object-cover [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]"
            />
          </div>
          <div className="reveal order-1 lg:order-2">
            <Kicker text="About Company" />
            <h2 className="display mt-4 max-w-xl text-4xl text-stone-900 sm:text-5xl">
              Roof Repair, Replacement Services in Brooklyn, NYC
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-7 max-w-xl text-[16px] leading-8 text-stone-600">
              If you live in Brooklyn, you know how the weather here can put your roof to the test.
              From freezing winter snow and icy winds off the Atlantic to summer heat waves and heavy
              rainstorms that seem to come out of nowhere, your roof takes the hit first. Over time,
              even the strongest roofs begin to show signs of wear. That&rsquo;s where Roof ON &ndash;
              NYC Roofing &amp; Construction Experts steps in.
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-8 text-stone-600">
              We&rsquo;ve proudly helped hundreds of homeowners with reliable, weather-resistant, and
              energy-efficient roofing solutions in Brooklyn, NY. Our certified contractors provide
              thorough roof inspections, pinpoint issues before they escalate, and use premium-grade
              materials.
            </p>
            <a
              href={TEL}
              className="btn-cut mt-8 inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Call Now
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ BROOKLYN SPECIALTY — BEFORE/AFTER REAL ============ */}
      <section className="bg-ink relative overflow-hidden">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="Flat Roofs & Brownstones" />
            <h2 className="display mt-4 text-4xl text-white sm:text-5xl">
              Reliable Flat Roof Services in Brooklyn, NY
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-7 max-w-2xl text-[15.5px] leading-7 text-stone-400">
              Flat roofs are a staple of Brooklyn architecture. A well-built one can last decades, while
              a poorly installed one can start leaking in a year. We&rsquo;ve repaired, restored, and
              replaced hundreds of flat roofs across Brooklyn &mdash; from small brownstones in Park
              Slope to large commercial buildings near Downtown.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {BEFORE_AFTER.map((b) => (
              <div key={b.src} className="group relative overflow-hidden bg-ink-soft">
                <div className="relative aspect-[1/1] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={b.src}
                    alt={b.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-ink/80 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-stone-300 backdrop-blur-sm">
                    Before
                  </span>
                  <span className="absolute right-3 top-3 bg-brand-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                    After
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-white">{b.caption}</p>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.1em] text-stone-500">Real Project · Brooklyn, NY</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/services/flat-roof-installation-repair/"
            className="btn-cut mt-10 inline-flex items-center gap-3 bg-brand-600 px-8 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
          >
            Flat Roof Services
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="Our Services" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              We Keep Brooklyn Homes Strong, Safe &amp; Stylish
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {/* Featured — All Types of Roofing */}
            <Link
              href="/services/"
              className="reveal group relative col-span-full overflow-hidden lg:col-span-3"
            >
              <div className="grid lg:grid-cols-[1.1fr_1fr]">
                <div className="relative min-h-[280px] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`${U}/Group-38394.jpg`}
                    alt="Shingle roofing and solar-ready flat roof installation"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center bg-ink p-9 lg:p-12">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-brand-500">
                    Every Roof, Every Style
                  </span>
                  <h3 className="display mt-3 text-3xl text-white sm:text-4xl">All Types of Roofing</h3>
                  <p className="mt-4 max-w-md text-[15px] leading-7 text-stone-400">
                    Every roof in Brooklyn, NYC &amp; its neighbourhood tells a different story, and
                    we&rsquo;ve worked on them all. Whether it&rsquo;s a classic brownstone or a modern
                    home, we install and repair roofs built to last through tough city weather.
                  </p>
                  <span className="mt-6 flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[0.1em] text-white">
                    View All Services
                    <span aria-hidden className="text-brand-500 transition group-hover:translate-x-1.5">→</span>
                  </span>
                </div>
              </div>
            </Link>

            {SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="reveal group relative flex flex-col overflow-hidden bg-white transition hover:-translate-y-1"
              >
                <div className="relative h-56 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col border border-t-0 border-stone-200 p-7">
                  <h3 className="display text-xl text-stone-900">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[14.5px] leading-7 text-stone-600">{s.text}</p>
                  <span className="mt-5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-600">
                    Learn More
                    <span aria-hidden className="transition group-hover:translate-x-1.5">→</span>
                  </span>
                </div>
                <div aria-hidden className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-brand-600 transition duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICE AREAS ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="Where We Work" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Roofing Coverage Across NYC &amp; Beyond
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
            <p className="mt-7 max-w-2xl text-[15.5px] leading-7 text-stone-600">
              Based in Brooklyn, our crews cover every borough plus Long Island and Northern New
              Jersey &mdash; same licensed, insured team wherever the job is.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden bg-stone-200 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <div key={r.name} className="bg-white p-8">
                <h3 className="display flex items-center gap-2.5 text-lg text-stone-900">
                  <Pin />
                  {r.name}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {r.areas.map((a) => (
                    <li key={a.href}>
                      <Link
                        href={a.href}
                        className="inline-block border border-stone-200 px-3.5 py-2 text-[13px] font-bold text-stone-700 transition hover:border-brand-600 hover:bg-brand-600 hover:text-white"
                      >
                        {a.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="grain relative overflow-hidden bg-ink">
        <div aria-hidden className="bg-blueprint absolute inset-0" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="Six Reasons" />
            <h2 className="display mt-4 text-4xl text-white sm:text-5xl">
              For People Choosing
              <br />
              NYC Roofing &amp; Waterproofing Experts
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <div className="mt-14 grid gap-px overflow-hidden bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r) => (
              <div key={r.title} className="group bg-ink-soft p-8 transition hover:bg-brand-600">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brand-500 transition group-hover:text-white">
                  {r.icon}
                </svg>
                <h3 className="display mt-5 text-xl text-white">{r.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-6 text-stone-400 transition group-hover:text-white/80">
                  {r.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="reveal">
              <h3 className="display text-2xl text-white sm:text-3xl">
                Licensed, Insured &amp; Certified Roofers
              </h3>
              <p className="mt-5 max-w-3xl text-[15px] leading-7 text-stone-400">
                When you hire Roof ON &ndash; NYC Roofing &amp; Construction Experts, you&rsquo;re
                trusting a team of real roofers who&rsquo;ve spent years working on homes just like
                yours. Each and every one of our crew members is licensed, insured, and trained to do
                roofing the correct way &mdash; safely, efficiently, and with care for your property.
                Our team follows clean, careful work practices from start to finish &mdash; covering
                surrounding areas, daily removal of debris, and keeping you informed on what&rsquo;s
                being done at each phase.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-4 sm:items-end">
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
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="Latest Projects" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Inspiration on Your Next Project
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <Lightbox
            images={GALLERY_IMAGES}
            className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3"
            itemClassNames={["col-span-2 row-span-2 md:col-span-2 md:row-span-2"]}
          />
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="reveal max-w-2xl">
            <Kicker text="How It's Work" />
            <h2 className="display mt-4 text-4xl text-stone-900 sm:text-5xl">
              Standard Working Process
            </h2>
            <div aria-hidden className="mt-6 h-1 w-16 bg-brand-600" />
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.n} className="reveal relative border border-stone-200 bg-white p-8">
                <span className="display absolute right-6 top-6 text-3xl text-stone-200">{p.n}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.icon} alt="" aria-hidden className="h-20 w-auto" />
                <h3 className="display mt-5 text-xl text-stone-900">{p.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-6 text-stone-600">{p.text}</p>
              </div>
            ))}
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
    </>
  );
}

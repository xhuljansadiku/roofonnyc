import fs from "fs";
import path from "path";

// Foto reale të projekteve, të organizuara në public/img/<Emri i Folderit> — një folder për shërbim.
// Mapon emrin e folderit te slug-u i faqes së shërbimit (content/pages/<slug>.json).
// `label` — fjali e shkurtër për alt-text (p.sh. "Commercial roofing project 3 — ...").
// `heading` — Title Case, për titullin e seksionit ("Recent {heading} Projects").
const FOLDERS: Record<string, { slug: string; label: string; heading: string }> = {
  "Commercial Roofing Services": { slug: "commercial-roofing-services", label: "Commercial roofing", heading: "Commercial Roofing" },
  "Flat Roof Installation & Repair": { slug: "flat-roof-installation-repair", label: "Flat roof installation and repair", heading: "Flat Roof Installation & Repair" },
  "Foundation Waterproofing Service": { slug: "waterproofing-services", label: "Foundation waterproofing", heading: "Foundation Waterproofing" },
  "Gutters & Metals Installation": { slug: "gutters-metals-installation", label: "Gutters and metals installation", heading: "Gutters & Metals Installation" },
  "New Skylight & Hatch Installation": { slug: "new-skylight-hatch-installation", label: "Skylight and hatch installation", heading: "Skylight & Hatch Installation" },
  "Rooftop Deck Installation": { slug: "rooftop-deck-installation", label: "Rooftop deck and paver", heading: "Rooftop Decks & Pavers" },
  "Shingle Roof Installation & Repair": { slug: "shingle-roof-repair-installation", label: "Shingle roof repair and installation", heading: "Shingle Roof Installation & Repair" },
};

const IMG_DIR = path.join(process.cwd(), "public", "img");
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

// "Blank N Grids Collage..." janë kolazhe/diagrame stok nga furnitori, jo foto reale të punës së Roof On — i lëmë jashtë.
const EXCLUDE = /^Blank\b/i;

// Renditje manuale e galerisë (opsionale); fotot që s'janë në listë dalin në fund, sipas emrit.
const ORDER: Record<string, string[]> = {
  "Rooftop Deck Installation": [
    "project (7).jpg",
    "20250406_085134.jpg",
    "20260630_124132.jpg",
    "20250402_153139.jpg",
    "20250508_131843.jpg",
    "20260630_100922.jpg",
    "20260630_124141.jpg",
    "20260630_113918.jpg",
    "20260630_113923.jpg",
    "project-7-after-crop.jpg",
    // Pllakat blu: në fund derisa klienti të sqarojë ngjyrën.
    "20260103_154503.jpg",
    "20260103_154509.jpg",
  ],
};

let cache: Record<string, { src: string; alt: string }[]> | null = null;

function readAll(): Record<string, { src: string; alt: string }[]> {
  const out: Record<string, { src: string; alt: string }[]> = {};
  for (const [folder, { slug, label }] of Object.entries(FOLDERS)) {
    const dir = path.join(IMG_DIR, folder);
    if (!fs.existsSync(dir)) continue;
    const order = ORDER[folder] ?? [];
    const rank = (f: string) => (order.includes(f) ? order.indexOf(f) : order.length);
    const files = fs
      .readdirSync(dir)
      .filter((f) => IMAGE_EXT.test(f) && !EXCLUDE.test(f))
      .sort()
      .sort((a, b) => rank(a) - rank(b));
    out[slug] = files.map((f, i) => ({
      src: encodeURI(`/img/${folder}/${f}`),
      alt: `${label} project ${i + 1}, Roof On, Brooklyn NY`,
    }));
  }
  return out;
}

export function getServiceGallery(slug: string): { src: string; alt: string }[] {
  if (!cache) cache = readAll();
  return cache[slug] ?? [];
}

const HEADING_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.values(FOLDERS).map(({ slug, heading }) => [slug, heading]),
);

// Etiketë e shkurtër, Title Case (pa qytet/lokacion) — për titullin e seksionit "Recent … Projects".
export function getServiceGalleryLabel(slug: string): string | undefined {
  return HEADING_BY_SLUG[slug];
}

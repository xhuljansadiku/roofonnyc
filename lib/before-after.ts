// Foto reale before/after nga puna e Roof On — dërguar nga klienti, tashmë me etiketa Before/After të pjekura në imazh.
// 6 të parat janë kuruar për impakt vizual (shingle repair, flat roof me skyline, skylight, brownstone,
// dy transformime deck-i); pjesa tjetër shfaqet pas "Show More".
const CURATED_IDS = [2, 10, 17, 34, 6, 27];
const REST_IDS = [1, 3, 4, 5, 7, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 25, 28, 30, 31];

const LABELS: Record<number, string> = {
  2: "Shingle roof repair",
  10: "Flat roof recoat, Manhattan skyline",
  17: "Skylight installation",
  34: "Brownstone roof, full crew",
  6: "Rooftop deck rebuild",
  27: "Rooftop deck, tile refresh",
};

export const BEFORE_AFTER_CURATED_COUNT = CURATED_IDS.length;

export const BEFORE_AFTER_IMAGES: { src: string; alt: string }[] = [...CURATED_IDS, ...REST_IDS].map((id) => ({
  src: `/img/before-after/${id}.webp`,
  alt: LABELS[id]
    ? `${LABELS[id]} — Roof On, Brooklyn NY, before and after`
    : `Real Roof On roofing project, before and after — Brooklyn, NY`,
}));

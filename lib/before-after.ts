// Foto reale before/after nga puna e Roof On — dërguar nga klienti, tashmë me etiketa Before/After të pjekura në imazh.
const IDS = [1, 2, 3, 4, 5, 6, 7, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 27, 28, 30, 31, 34];

export const BEFORE_AFTER_IMAGES: { src: string; alt: string }[] = IDS.map((id) => ({
  src: `/img/before-after/${id}.webp`,
  alt: `Real Roof On roofing project, before and after — Brooklyn, NY`,
}));

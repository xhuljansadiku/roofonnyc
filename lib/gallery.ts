// Foto reale të projekteve — përdoren te homepage dhe te faqja /gallery/
// Rrjedh nga i njëjti pool i verifikuar si before/after (dërguar nga klienti), duke lënë jashtë
// ato 6 që janë kuruar tashmë për seksionin Before/After në homepage — shmang përsëritjen.
import { BEFORE_AFTER_IMAGES, BEFORE_AFTER_CURATED_COUNT } from "./before-after";

export const GALLERY_IMAGES: { src: string; alt: string }[] = BEFORE_AFTER_IMAGES.slice(
  BEFORE_AFTER_CURATED_COUNT,
);

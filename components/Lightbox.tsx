"use client";

import { useCallback, useEffect, useState } from "react";
import Photo, { fixedPhotoSrc } from "./Photo";

type Img = { src: string; alt: string };

export default function Lightbox({
  images,
  className,
  itemClassNames,
  aspect = "aspect-[4/3]",
}: {
  images: Img[];
  className?: string;
  itemClassNames?: string[];
  aspect?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, prev, next]);

  return (
    <>
      <div className={className}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open image: ${img.alt}`}
            className={`group relative overflow-hidden text-left ${itemClassNames?.[i] || ""}`}
          >
            <Photo
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`${aspect} w-full object-cover transition duration-700 group-hover:scale-110`}
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
            <div aria-hidden className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-brand-600 transition duration-300 group-hover:scale-x-100" />
            <span
              aria-hidden
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-ink/70 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:bg-white/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-white transition hover:bg-white/10 sm:left-6"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-white transition hover:bg-white/10 sm:right-6"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={fixedPhotoSrc(images[openIndex].src)}
            alt={images[openIndex].alt}
            className="max-h-[85vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-extrabold uppercase tracking-[0.18em] text-stone-400">
            {openIndex + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  );
}

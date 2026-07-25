"use client";

import { useState } from "react";
import Lightbox from "./Lightbox";

type Img = { src: string; alt: string };

export default function BeforeAfterGallery({
  images,
  initialCount,
}: {
  images: Img[];
  initialCount: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? images : images.slice(0, initialCount);
  const hiddenCount = images.length - initialCount;

  return (
    <div>
      <Lightbox
        images={visible}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aspect="aspect-square"
      />

      {!expanded && hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="btn-cut inline-flex items-center gap-3 border border-white/20 bg-transparent px-8 py-4 font-extrabold text-white transition hover:border-brand-500 hover:bg-brand-600"
          >
            Show {hiddenCount} More Projects
            <span aria-hidden>↓</span>
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import type { PhotoTone } from "@/types";
import { GalleryActions } from "./GalleryActions";
import { ChevronLeftIcon } from "./icons/ChevronLeftIcon";
import { ChevronRightIcon } from "./icons/ChevronRightIcon";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type RoomGalleryProps = {
  photos: PhotoTone[];
  title: string;
};

const arrowClass =
  "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white";

export const RoomGallery = ({ photos, title }: RoomGalleryProps) => {
  const [index, setIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const total = photos.length;

  const goTo = (delta: number) =>
    setIndex((current) => (current + delta + total) % total);

  return (
    <section aria-label="Galería de fotos" className="relative">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface md:mx-auto md:mt-4 md:aspect-[16/9] md:max-w-7xl md:rounded-2xl lg:aspect-[21/9]">
        <PhotoPlaceholder
          tone={photos[index]}
          label={`Foto ${index + 1} de ${total} de ${title}`}
          className="h-full w-full"
        />
        <GalleryActions
          title={title}
          isSaved={isSaved}
          onToggleSave={() => setIsSaved((saved) => !saved)}
        />
        <button
          type="button"
          onClick={() => goTo(-1)}
          aria-label="Foto anterior"
          className={`${arrowClass} left-2`}
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(1)}
          aria-label="Foto siguiente"
          className={`${arrowClass} right-2`}
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
        <p
          aria-live="polite"
          className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white"
        >
          {index + 1} / {total}
        </p>
      </div>
    </section>
  );
};

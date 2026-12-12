"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, formatRating } from "@/lib/format";
import type { Listing } from "@/types";
import { HeartIcon } from "./icons/HeartIcon";
import { StarIcon } from "./icons/StarIcon";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type ListingCardProps = {
  listing: Listing;
};

export const ListingCard = ({ listing }: ListingCardProps) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <article className="group relative">
      <Link href={`/rooms/${listing.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface">
          <PhotoPlaceholder
            tone={listing.photoTone}
            label={`Foto de ${listing.title}`}
            className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
          />
          {listing.isGuestFavorite && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm">
              Recomendación del viajero
            </span>
          )}
        </div>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="truncate text-sm font-semibold text-ink">{listing.title}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm text-ink">
            <StarIcon className="h-3.5 w-3.5" />
            {formatRating(listing.rating)}
          </span>
        </div>
        <p className="truncate text-sm text-muted">{listing.location}</p>
        <p className="mt-1 text-sm text-ink">
          <span className="font-semibold">{formatPrice(listing.pricePerNight)} €</span>{" "}
          por noche
        </p>
      </Link>
      <button
        type="button"
        aria-pressed={isSaved}
        aria-label={
          isSaved
            ? `Quitar ${listing.title} de favoritos`
            : `Guardar ${listing.title} en favoritos`
        }
        onClick={() => setIsSaved((saved) => !saved)}
        className="absolute right-3 top-3 rounded-full p-1 transition hover:scale-110"
      >
        <HeartIcon
          filled={isSaved}
          className={`h-6 w-6 ${
            isSaved
              ? "text-brand"
              : "text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
          }`}
        />
      </button>
    </article>
  );
};

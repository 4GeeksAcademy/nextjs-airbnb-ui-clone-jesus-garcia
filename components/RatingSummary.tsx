import { formatRating } from "@/lib/format";
import { StarRating } from "./StarRating";

type RatingSummaryProps = {
  rating: number;
  reviewCount: number;
  isGuestFavorite: boolean;
};

export const RatingSummary = ({
  rating,
  reviewCount,
  isGuestFavorite,
}: RatingSummaryProps) => (
  <section
    aria-label="Valoraciones del alojamiento"
    className="grid grid-cols-3 divide-x divide-line border-b border-line py-4 text-center"
  >
    <div className="px-1">
      <p className="text-lg font-semibold text-ink">{formatRating(rating)}</p>
      <StarRating value={rating} />
    </div>
    <div className="flex flex-col items-center justify-center px-2">
      <p className="text-xs font-medium text-ink">
        {isGuestFavorite ? "Recomendación del viajero" : "Alojamiento verificado"}
      </p>
    </div>
    <div className="flex flex-col items-center justify-center px-1">
      <p className="text-lg font-semibold text-ink">{reviewCount}</p>
      <p className="text-xs text-muted">evaluaciones</p>
    </div>
  </section>
);

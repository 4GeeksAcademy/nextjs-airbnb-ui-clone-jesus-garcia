import { StarIcon } from "./icons/StarIcon";

type StarRatingProps = {
  value: number;
  className?: string;
};

export const StarRating = ({ value, className = "" }: StarRatingProps) => (
  <span
    aria-hidden="true"
    className={`flex items-center justify-center gap-0.5 ${className}`}
  >
    {Array.from({ length: 5 }, (_, index) => (
      <StarIcon
        key={index}
        className={`h-3 w-3 ${index < Math.round(value) ? "text-ink" : "text-line"}`}
      />
    ))}
  </span>
);

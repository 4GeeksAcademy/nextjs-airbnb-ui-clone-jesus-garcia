import Link from "next/link";
import { ChevronLeftIcon } from "./icons/ChevronLeftIcon";
import { HeartIcon } from "./icons/HeartIcon";

type GalleryActionsProps = {
  title: string;
  isSaved: boolean;
  onToggleSave: () => void;
};

const actionClass =
  "flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition hover:bg-white";

export const GalleryActions = ({
  title,
  isSaved,
  onToggleSave,
}: GalleryActionsProps) => {
  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      void navigator.share({ title, url: window.location.href });
    }
  };

  return (
    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
      <Link href="/catalog" aria-label="Volver al catálogo" className={actionClass}>
        <ChevronLeftIcon className="h-5 w-5" />
      </Link>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Compartir alojamiento"
          className={actionClass}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M12 15V3m0 0L8 7m4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
          </svg>
        </button>
        <button
          type="button"
          aria-pressed={isSaved}
          onClick={onToggleSave}
          aria-label={isSaved ? "Quitar de favoritos" : "Guardar en favoritos"}
          className={actionClass}
        >
          <HeartIcon
            filled={isSaved}
            className={`h-5 w-5 ${isSaved ? "text-brand" : "text-ink"}`}
          />
        </button>
      </div>
    </div>
  );
};

import Link from "next/link";
import { SearchIcon } from "./icons/SearchIcon";

type SearchSummaryProps = {
  location: string;
  dates: string;
};

export const SearchSummary = ({ location, dates }: SearchSummaryProps) => (
  <Link
    href="/"
    aria-label="Volver a la búsqueda de alojamientos"
    className="mx-auto flex max-w-md items-center gap-3 rounded-full border border-line px-4 py-1.5 shadow-sm transition hover:shadow-md"
  >
    <SearchIcon className="h-4 w-4 shrink-0 text-brand" />
    <span className="min-w-0">
      <span className="block truncate text-sm font-semibold text-ink">{location}</span>
      <span className="block truncate text-xs text-muted">{dates}</span>
    </span>
  </Link>
);

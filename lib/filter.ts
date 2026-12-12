import type { Listing, SortOrder } from "@/types";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const matchesQuery = (listing: Listing, query: string) => {
  const term = normalize(query.trim());
  if (!term) return true;

  return [listing.title, listing.location].some((value) =>
    normalize(value).includes(term),
  );
};

export const sortByPrice = (listings: Listing[], order: SortOrder) =>
  [...listings].sort((a, b) =>
    order === "asc"
      ? a.pricePerNight - b.pricePerNight
      : b.pricePerNight - a.pricePerNight,
  );

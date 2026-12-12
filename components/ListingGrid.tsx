import type { Listing } from "@/types";
import { ListingCard } from "./ListingCard";

type ListingGridProps = {
  listings: Listing[];
  columns?: 3 | 4;
};

const gridClasses = {
  3: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export const ListingGrid = ({ listings, columns = 4 }: ListingGridProps) => (
  <div className={`grid gap-x-4 gap-y-8 ${gridClasses[columns]}`}>
    {listings.map((listing) => (
      <ListingCard key={listing.id} listing={listing} />
    ))}
  </div>
);

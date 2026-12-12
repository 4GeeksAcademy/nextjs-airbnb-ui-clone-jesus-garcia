import { CardSkeleton } from "./CardSkeleton";

type ListingGridSkeletonProps = {
  columns?: 3 | 4;
};

const gridClasses = {
  3: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export const ListingGridSkeleton = ({
  columns = 4,
}: ListingGridSkeletonProps) => (
  <div
    role="status"
    aria-label="Cargando alojamientos"
    className={`grid gap-x-4 gap-y-8 ${gridClasses[columns]}`}
  >
    {Array.from({ length: 8 }, (_, index) => (
      <CardSkeleton key={index} />
    ))}
    <span className="sr-only">Cargando alojamientos…</span>
  </div>
);

import type { SortOrder } from "@/types";
import { SortControl } from "./SortControl";

type ResultsHeaderProps = {
  count: number;
  isLoading: boolean;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
};

export const ResultsHeader = ({
  count,
  isLoading,
  sortOrder,
  onSortChange,
}: ResultsHeaderProps) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 className="text-xl font-semibold text-ink sm:text-2xl">
        Alojamientos en Mijas
      </h1>
      <p className="mt-1 text-sm text-muted" role="status">
        {isLoading ? "Buscando alojamientos…" : `${count} alojamientos encontrados`}
      </p>
    </div>
    <SortControl value={sortOrder} onChange={onSortChange} />
  </div>
);

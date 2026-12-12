import type { SortOrder } from "@/types";

type SortControlProps = {
  value: SortOrder;
  onChange: (order: SortOrder) => void;
};

export const SortControl = ({ value, onChange }: SortControlProps) => (
  <div className="flex items-center gap-2">
    <label htmlFor="sort-by-price" className="text-sm text-muted">
      Ordenar por precio
    </label>
    <select
      id="sort-by-price"
      value={value}
      onChange={(event) => onChange(event.target.value as SortOrder)}
      className="rounded-full border border-line bg-white px-3 py-2 text-sm font-medium text-ink outline-none transition focus:border-ink"
    >
      <option value="asc">Ascendente</option>
      <option value="desc">Descendente</option>
    </select>
  </div>
);

import { categories } from "@/lib/categories";
import type { CategoryId } from "@/types";

type CategoryFiltersProps = {
  active: CategoryId;
  onChange: (category: CategoryId) => void;
};

export const CategoryFilters = ({ active, onChange }: CategoryFiltersProps) => (
  <nav
    aria-label="Filtrar por categoría"
    className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-3"
  >
    {categories.map((category) => {
      const isActive = category.id === active;

      return (
        <button
          key={category.id}
          type="button"
          aria-pressed={isActive}
          onClick={() => onChange(category.id)}
          className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
            isActive
              ? "border-ink bg-white text-ink shadow-sm"
              : "border-transparent text-muted hover:border-line hover:text-ink"
          }`}
        >
          <span aria-hidden="true" className="text-base leading-none">
            {category.icon}
          </span>
          {category.label}
        </button>
      );
    })}
  </nav>
);

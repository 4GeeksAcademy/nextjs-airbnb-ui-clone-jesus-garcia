import { CloseIcon } from "./icons/CloseIcon";
import { SearchIcon } from "./icons/SearchIcon";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export const SearchBar = ({ value, onChange }: SearchBarProps) => (
  <div className="mx-auto flex h-11 w-full max-w-md items-center gap-2 rounded-full border border-line bg-white px-4 shadow-sm transition focus-within:border-ink hover:shadow-md">
    <SearchIcon className="h-4 w-4 shrink-0" />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Empieza a buscar"
      aria-label="Buscar alojamientos por nombre o ubicación"
      className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
    />
    {value.length > 0 && (
      <button
        type="button"
        onClick={() => onChange("")}
        aria-label="Borrar búsqueda"
        className="rounded-full bg-surface p-1 text-muted transition hover:text-ink"
      >
        <CloseIcon className="h-3.5 w-3.5" />
      </button>
    )}
  </div>
);

export const MapPlaceholder = () => (
  <aside
    aria-label="Mapa de alojamientos: vista no disponible"
    className="relative mt-8 flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface lg:sticky lg:top-24 lg:mt-0 lg:h-[calc(100vh-8rem)]"
  >
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.9),transparent_55%)]"
    />
    <span
      aria-hidden="true"
      className="absolute left-[22%] top-[28%] h-4 w-4 rounded-full border-2 border-white bg-brand shadow-md"
    />
    <span
      aria-hidden="true"
      className="absolute left-[64%] top-[44%] h-5 w-5 rounded-full border-2 border-white bg-brand shadow-md"
    />
    <span
      aria-hidden="true"
      className="absolute left-[38%] top-[68%] h-3.5 w-3.5 rounded-full border-2 border-white bg-brand shadow-md"
    />
    <div className="relative flex flex-col items-center text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinejoin="round"
          className="h-6 w-6 text-brand"
        >
          <path d="M12 21s-7-4.7-7-10a7 7 0 1 1 14 0c0 5.3-7 10-7 10z" />
          <circle cx="12" cy="11" r="2.5" />
        </svg>
      </span>
      <p className="mt-2 text-sm font-semibold text-ink">Mapa</p>
      <p className="text-xs text-muted">Vista de mapa no disponible</p>
    </div>
  </aside>
);

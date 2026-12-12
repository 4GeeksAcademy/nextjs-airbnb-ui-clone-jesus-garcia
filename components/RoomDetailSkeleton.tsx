export const RoomDetailSkeleton = () => (
  <div
    role="status"
    aria-label="Cargando alojamiento"
    className="mx-auto max-w-7xl animate-pulse px-4 py-6"
  >
    <div className="aspect-[4/3] rounded-2xl bg-surface md:aspect-[16/9]" />
    <div className="mt-6 h-7 w-2/3 rounded bg-surface" />
    <div className="mt-3 h-4 w-1/2 rounded bg-surface" />
    <div className="mt-6 h-4 w-1/3 rounded bg-surface" />
    <span className="sr-only">Cargando alojamiento…</span>
  </div>
);

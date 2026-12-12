import Link from "next/link";

export const RoomNotFound = () => (
  <main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
    <p className="text-lg font-semibold text-ink">Alojamiento no encontrado</p>
    <p className="mt-1 text-sm text-muted">
      Puede que el enlace esté mal o que el alojamiento ya no esté disponible.
    </p>
    <Link
      href="/catalog"
      className="mt-4 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
    >
      Volver al catálogo
    </Link>
  </main>
);

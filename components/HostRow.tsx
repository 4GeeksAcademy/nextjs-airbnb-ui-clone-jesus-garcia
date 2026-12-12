import type { Host } from "@/types";

type HostRowProps = {
  host: Host;
};

export const HostRow = ({ host }: HostRowProps) => (
  <section aria-label="Anfitrión" className="flex items-center gap-4 border-b border-line py-6">
    <div
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-lg font-semibold text-white"
    >
      {host.initials}
    </div>
    <div className="min-w-0">
      <h2 className="truncate text-base font-semibold text-ink">
        Anfitrión: {host.name}
      </h2>
      <p className="mt-0.5 text-sm text-muted">
        {host.yearsHosting} años como anfitrión
      </p>
      {host.isSuperhost && (
        <p className="mt-1 inline-block rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-ink">
          Superanfitrión
        </p>
      )}
    </div>
  </section>
);

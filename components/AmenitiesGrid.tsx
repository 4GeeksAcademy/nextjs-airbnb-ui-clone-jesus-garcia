import type { ReactNode } from "react";
import type { Amenity, AmenityIcon } from "@/types";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "h-5 w-5",
};

const icons: Record<AmenityIcon, ReactNode> = {
  wifi: (
    <svg {...iconProps}><path d="M4 8.5a12 12 0 0 1 16 0M7.5 12a8 8 0 0 1 9 0M10.5 15.5a3 3 0 0 1 3 0M12 19h.01" /></svg>
  ),
  kitchen: (
    <svg {...iconProps}><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 4h-2M4 21h14" /></svg>
  ),
  pool: (
    <svg {...iconProps}><path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5S16 16 18 16s2-1.5 4-1.5M2 20c2 0 2-1.5 4-1.5S8 20 10 20s2-1.5 4-1.5S16 20 18 20s2-1.5 4-1.5M8 12V5a2 2 0 0 1 4 0M16 12V5a2 2 0 0 0-4 0" /></svg>
  ),
  parking: (
    <svg {...iconProps}><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3" /></svg>
  ),
  tv: (
    <svg {...iconProps}><rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 21h8M12 16.5V21" /></svg>
  ),
  ac: (
    <svg {...iconProps}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9 4.5l3 3 3-3M9 19.5l3-3 3 3" /></svg>
  ),
  washer: (
    <svg {...iconProps}><rect x="4" y="3" width="16" height="18" rx="3" /><circle cx="12" cy="14" r="4" /><path d="M8 7h.01M12 7h.01" /></svg>
  ),
  workspace: (
    <svg {...iconProps}><rect x="4" y="6" width="16" height="10" rx="2" /><path d="M2 19h20M9 16l-1 3M15 16l1 3" /></svg>
  ),
};

type AmenitiesGridProps = {
  amenities: Amenity[];
};

export const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => (
  <section aria-labelledby="amenities-heading" className="border-b border-line py-6">
    <h2 id="amenities-heading" className="text-base font-semibold text-ink">
      Servicios
    </h2>
    <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {amenities.map((amenity) => (
        <li key={amenity.id} className="flex items-center gap-3 text-sm text-ink">
          <span aria-hidden="true">{icons[amenity.icon]}</span>
          {amenity.label}
        </li>
      ))}
    </ul>
  </section>
);

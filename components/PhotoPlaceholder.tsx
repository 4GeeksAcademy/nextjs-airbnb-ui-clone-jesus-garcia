import type { PhotoTone } from "@/types";

const tones: Record<PhotoTone, string> = {
  sunset: "from-rose-200 via-orange-100 to-amber-200",
  sea: "from-sky-200 via-cyan-100 to-blue-200",
  forest: "from-emerald-200 via-lime-100 to-teal-200",
  sand: "from-amber-200 via-yellow-100 to-orange-200",
  lavender: "from-violet-200 via-fuchsia-100 to-pink-200",
  stone: "from-stone-300 via-stone-200 to-neutral-100",
  mint: "from-teal-200 via-emerald-100 to-cyan-100",
  dusk: "from-indigo-200 via-purple-100 to-rose-200",
};

type PhotoPlaceholderProps = {
  tone: PhotoTone;
  label: string;
  className?: string;
};

export const PhotoPlaceholder = ({
  tone,
  label,
  className = "",
}: PhotoPlaceholderProps) => (
  <div
    role="img"
    aria-label={label}
    className={`bg-gradient-to-br ${tones[tone]} ${className}`}
  >
    <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_60%)]" />
  </div>
);

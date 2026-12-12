import type { IconProps } from "@/types";

export const CloseIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className={className}
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

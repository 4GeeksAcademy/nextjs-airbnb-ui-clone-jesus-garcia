import type { IconProps } from "@/types";

export const MenuIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    className={className}
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

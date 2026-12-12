import type { IconProps } from "@/types";

type HeartIconProps = IconProps & {
  filled?: boolean;
};

export const HeartIcon = ({ className, filled = false }: HeartIconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={2}
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3.5c0 5.4-7.5 10-7.5 10z" />
  </svg>
);

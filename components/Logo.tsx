import Link from "next/link";

export const Logo = () => (
  <Link
    href="/"
    aria-label="Airbnb, ir al inicio"
    className="flex shrink-0 items-center gap-1.5 text-brand"
  >
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor" className="h-8 w-8">
      <path d="M16 3 3 13.5V29h9V19h8v10h9V13.5z" />
    </svg>
    <span className="hidden text-xl font-bold tracking-tight sm:inline">airbnb</span>
  </Link>
);

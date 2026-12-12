import Link from "next/link";
import { ChevronRightIcon } from "./icons/ChevronRightIcon";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
};

export const SectionHeader = ({ title, subtitle, action }: SectionHeaderProps) => (
  <div className="flex items-end justify-between gap-3">
    <div>
      <h2 className="text-lg font-semibold text-ink sm:text-xl">{title}</h2>
      {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
    </div>
    {action && (
      <Link
        href={action.href}
        aria-label={action.label}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition hover:bg-surface"
      >
        <ChevronRightIcon className="h-4 w-4" />
      </Link>
    )}
  </div>
);

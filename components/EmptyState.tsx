import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: { label: string; href: string };
};

export const EmptyState = ({ title, description, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center">
    <p className="text-base font-semibold text-ink">{title}</p>
    <p className="mt-1 max-w-sm text-sm text-muted">{description}</p>
    {action && (
      <Link
        href={action.href}
        className="mt-4 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
      >
        {action.label}
      </Link>
    )}
  </div>
);

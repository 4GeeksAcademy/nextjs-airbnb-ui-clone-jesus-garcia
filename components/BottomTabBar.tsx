"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { GridIcon } from "./icons/GridIcon";
import { HeartIcon } from "./icons/HeartIcon";
import { MessageIcon } from "./icons/MessageIcon";
import { SearchIcon } from "./icons/SearchIcon";
import { UserIcon } from "./icons/UserIcon";

type Tab = {
  label: string;
  icon: ReactNode;
  href?: string;
};

const tabs: Tab[] = [
  { label: "Explorar", icon: <SearchIcon className="h-6 w-6" />, href: "/" },
  { label: "Catálogo", icon: <GridIcon className="h-6 w-6" />, href: "/catalog" },
  { label: "Favoritos", icon: <HeartIcon className="h-6 w-6" /> },
  { label: "Mensajes", icon: <MessageIcon className="h-6 w-6" /> },
  { label: "Perfil", icon: <UserIcon className="h-6 w-6" /> },
];

export const BottomTabBar = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="flex items-stretch justify-around">
        {tabs.map((tab) => {
          const isActive = tab.href
            ? tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href)
            : false;
          const content = (
            <span
              className={`flex flex-col items-center gap-1 py-2 text-[11px] ${
                isActive ? "font-semibold text-brand" : "text-muted"
              }`}
            >
              {tab.icon}
              {tab.label}
            </span>
          );

          return (
            <li key={tab.label} className="flex-1">
              {tab.href ? (
                <Link
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className="block"
                >
                  {content}
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Próximamente"
                  className="w-full cursor-not-allowed opacity-60"
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

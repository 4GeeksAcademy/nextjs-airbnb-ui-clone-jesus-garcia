import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";

type NavbarProps = {
  children?: ReactNode;
};

export const Navbar = ({ children }: NavbarProps) => (
  <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3">
      <Logo />
      <div className="flex min-w-0 flex-1 justify-center px-1">{children}</div>
      <UserMenu />
    </div>
  </header>
);

import { MenuIcon } from "./icons/MenuIcon";
import { UserIcon } from "./icons/UserIcon";

export const UserMenu = () => (
  <button
    type="button"
    aria-label="Menú de usuario"
    aria-haspopup="menu"
    className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2.5 pr-1.5 transition hover:shadow-md"
  >
    <MenuIcon className="h-4 w-4" />
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white">
      <UserIcon className="h-4 w-4" />
    </span>
  </button>
);

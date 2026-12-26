import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import Menu from "../Fragments/Menu";
import Logo from "../Fragments/Logo";
import Theme from "../Fragments/ThemeTheme";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-400 dark:border-slate-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-16 xl:px-24 py-3 md:py-5">
        <Logo>DAW</Logo>

        <div className="flex items-center gap-2 sm:gap-3 lg:gap-8">
          {/* Menu desktop */}
          <div className="hidden sm:block">
            <Menu />
          </div>

          <Theme />

          {/* Tombol hamburger: hanya di < sm */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="sm:hidden p-2 rounded-lg text-blue-600 dark:text-blue-800 hover:text-blue-800 dark:hover:text-blue-300 transition-all cursor-pointer"
          >
            {isOpen ? <X size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>
      </div>

      {/* Dropdown mobile */}
      {isOpen && (
        <div
  id="mobile-menu"
  className="sm:hidden absolute inset-x-0 top-full border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 shadow-xl"
>
  <Menu mobile onItemClick={closeMenu} />
</div>
      )}
    </nav>
  );
};

export default Navbar;
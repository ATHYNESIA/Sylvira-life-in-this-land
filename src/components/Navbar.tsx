import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { Translations } from "../i18n/translations";

export type AppView = "home" | "upload" | "results";

interface NavbarProps {
  currentView: AppView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateUpload: () => void;
  t: Translations;
}

export function Navbar({ currentView, onNavigateHome, onNavigateUpload, t }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="border-b border-[#C5DBC6] dark:border-[#243E2D] bg-[#E5F2E4] dark:bg-[#13241A] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateHome())}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#132A1B] dark:text-[#EAF4EC] whitespace-nowrap shrink-0 hover:text-[#287246] dark:hover:text-[#6EE7A0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480] rounded-sm"
        >
          Sylvira
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2F4E3A] dark:text-[#B8D0BF]"
        >
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#132A1B] dark:hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480] ${
              currentView === "home" ? "text-[#132A1B] dark:text-white underline" : ""
            }`}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={onNavigateUpload}
            className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#132A1B] dark:hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480] ${
              currentView === "upload" ? "text-[#132A1B] dark:text-white underline" : ""
            }`}
          >
            {t.nav.identify}
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome("species-guide")}
            className="py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#132A1B] dark:hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480]"
          >
            {t.nav.guide}
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome("about")}
            className="py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#132A1B] dark:hover:text-white hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480]"
          >
            {t.nav.about}
          </button>
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateUpload)}
            className="px-4 py-2 text-sm font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480]"
          >
            {t.nav.uploadPhoto}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#132A1B] dark:text-[#EAF4EC] hover:bg-[#D5E9D5] dark:hover:bg-[#1C3324] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#C5DBC6] dark:border-[#243E2D] bg-[#E5F2E4] dark:bg-[#13241A] px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome())}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#132A1B] dark:text-[#EAF4EC] rounded-lg hover:bg-[#D5E9D5] dark:hover:bg-[#1C3324] cursor-pointer"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateUpload)}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#132A1B] dark:text-[#EAF4EC] rounded-lg hover:bg-[#D5E9D5] dark:hover:bg-[#1C3324] cursor-pointer"
          >
            {t.nav.identify}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome("species-guide"))}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#132A1B] dark:text-[#EAF4EC] rounded-lg hover:bg-[#D5E9D5] dark:hover:bg-[#1C3324] cursor-pointer"
          >
            {t.nav.guide}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome("about"))}
            className="w-full text-left px-3 py-2.5 text-sm font-medium text-[#132A1B] dark:text-[#EAF4EC] rounded-lg hover:bg-[#D5E9D5] dark:hover:bg-[#1C3324] cursor-pointer"
          >
            {t.nav.about}
          </button>
        </nav>
      )}
    </header>
  );
}

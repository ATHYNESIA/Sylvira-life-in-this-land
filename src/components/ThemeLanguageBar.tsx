import { Globe, Moon, Sun } from "lucide-react";
import { LANGUAGE_OPTIONS, type Translations } from "../i18n/translations";
import type { AppLanguage, AppTheme } from "../types/species";

interface ThemeLanguageBarProps {
  theme: AppTheme;
  onToggleTheme: (next: AppTheme) => void;
  language: AppLanguage;
  onChangeLanguage: (next: AppLanguage) => void;
  t: Translations;
}

export function ThemeLanguageBar({
  theme,
  onToggleTheme,
  language,
  onChangeLanguage,
  t,
}: ThemeLanguageBarProps) {
  return (
    <div className="border-b border-[#C5DBC6] dark:border-[#243E2D] bg-[#EEF6ED] dark:bg-[#102016]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Language selector */}
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#395944] dark:text-[#96B59F]">
            <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.toolbar.language}</span>
          </span>
          <div
            role="group"
            aria-label={t.toolbar.language}
            className="inline-flex items-center gap-0.5 p-0.5 bg-[#DCECD9] dark:bg-[#182F21] border border-[#C5DBC6] dark:border-[#284533] rounded-lg"
          >
            {LANGUAGE_OPTIONS.map((option) => (
              <button
                key={option.code}
                type="button"
                onClick={() => onChangeLanguage(option.code)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480] ${
                  language === option.code
                    ? "bg-[#F8FCF7] dark:bg-[#244430] text-[#132A1B] dark:text-[#EAF4EC] shadow-xs"
                    : "text-[#2F4E3A] dark:text-[#96B59F] hover:text-[#132A1B] dark:hover:text-[#EAF4EC]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Light / Dark mode selector */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-medium text-[#395944] dark:text-[#96B59F]">
            {t.toolbar.appearance}
          </span>
          <div
            role="group"
            aria-label={t.toolbar.appearance}
            className="inline-flex items-center gap-0.5 p-0.5 bg-[#DCECD9] dark:bg-[#182F21] border border-[#C5DBC6] dark:border-[#284533] rounded-lg"
          >
            <button
              type="button"
              onClick={() => onToggleTheme("light")}
              aria-pressed={theme === "light"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480] ${
                theme === "light"
                  ? "bg-[#F8FCF7] dark:bg-[#244430] text-[#132A1B] dark:text-[#EAF4EC] shadow-xs"
                  : "text-[#2F4E3A] dark:text-[#96B59F] hover:text-[#132A1B] dark:hover:text-[#EAF4EC]"
              }`}
            >
              <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.toolbar.lightMode}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme("dark")}
              aria-pressed={theme === "dark"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480] ${
                theme === "dark"
                  ? "bg-[#F8FCF7] dark:bg-[#244430] text-[#132A1B] dark:text-[#EAF4EC] shadow-xs"
                  : "text-[#2F4E3A] dark:text-[#96B59F] hover:text-[#132A1B] dark:hover:text-[#EAF4EC]"
              }`}
            >
              <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.toolbar.darkMode}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

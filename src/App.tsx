import { useEffect, useState } from "react";
import { HomePage } from "./components/HomePage";
import { Navbar, type AppView } from "./components/Navbar";
import { ResultsPage } from "./components/ResultsPage";
import { ThemeLanguageBar } from "./components/ThemeLanguageBar";
import { UploadPage } from "./components/UploadPage";
import { getFeaturedSpecies } from "./data/featuredSpecies";
import { TRANSLATIONS } from "./i18n/translations";
import type {
  AppLanguage,
  AppTheme,
  FeaturedSpeciesItem,
  SpeciesIdentification,
} from "./types/species";

interface ActiveResult {
  imageUrl: string;
  data: SpeciesIdentification;
  isSample: boolean;
  featuredId?: string;
}

const THEME_STORAGE_KEY = "sylvira-theme";
const LANG_STORAGE_KEY = "sylvira-language";

function getInitialTheme(): AppTheme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getInitialLanguage(): AppLanguage {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === "en" || stored === "fil" || stored === "ceb") return stored;
  return "en";
}

export default function App() {
  const [view, setView] = useState<AppView>("home");
  const [activeResult, setActiveResult] = useState<ActiveResult | null>(null);
  const [theme, setTheme] = useState<AppTheme>(getInitialTheme);
  const [language, setLanguage] = useState<AppLanguage>(getInitialLanguage);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
  }, [language]);

  const handleChangeLanguage = (nextLang: AppLanguage) => {
    setLanguage(nextLang);
    if (activeResult?.featuredId) {
      const updated = getFeaturedSpecies(nextLang).find(
        (item) => item.id === activeResult.featuredId
      );
      if (updated) {
        setActiveResult({
          imageUrl: updated.imageUrl,
          data: updated.profile,
          isSample: true,
          featuredId: updated.id,
        });
      }
    }
  };

  const navigateHome = (sectionId?: string) => {
    setView("home");
    if (sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navigateUpload = () => {
    setView("upload");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectFeaturedSpecies = (item: FeaturedSpeciesItem) => {
    setActiveResult({
      imageUrl: item.imageUrl,
      data: item.profile,
      isSample: true,
      featuredId: item.id,
    });
    setView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleIdentificationSuccess = (
    previewUrl: string,
    data: SpeciesIdentification,
    isSample: boolean
  ) => {
    setActiveResult({
      imageUrl: previewUrl,
      data,
      isSample,
    });
    setView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EDF5EC] dark:bg-[#0D1A12] text-[#132A1B] dark:text-[#EAF4EC] transition-colors">
      <Navbar
        currentView={view}
        onNavigateHome={navigateHome}
        onNavigateUpload={navigateUpload}
        t={t}
      />

      <ThemeLanguageBar
        theme={theme}
        onToggleTheme={setTheme}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        t={t}
      />

      <div className="flex-1">
        {view === "home" && (
          <HomePage
            onStartUpload={navigateUpload}
            onSelectSpecies={handleSelectFeaturedSpecies}
            language={language}
            t={t}
          />
        )}

        {view === "upload" && (
          <UploadPage
            onBackHome={() => navigateHome()}
            onIdentificationSuccess={handleIdentificationSuccess}
            language={language}
            t={t}
          />
        )}

        {view === "results" && activeResult && (
          <ResultsPage
            imageUrl={activeResult.imageUrl}
            result={activeResult.data}
            isSample={activeResult.isSample}
            onIdentifyAnother={navigateUpload}
            onBackHome={navigateHome}
            t={t}
          />
        )}
      </div>

      <footer className="border-t border-[#C5DBC6] dark:border-[#243E2D] bg-[#E5F2E4] dark:bg-[#13241A] transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#395944] dark:text-[#96B59F]">
          <p className="font-display font-medium text-[#132A1B] dark:text-[#EAF4EC]">Sylvira</p>
          <p>{t.footer.tagline}</p>
        </div>
      </footer>
    </div>
  );
}

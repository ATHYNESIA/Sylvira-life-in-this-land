import { ArrowRight, Upload } from "lucide-react";
import { useState } from "react";
import { getFeaturedSpecies, HERO_RAINFOREST_IMAGE } from "../data/featuredSpecies";
import type { Translations } from "../i18n/translations";
import type { AppLanguage, FeaturedSpeciesItem } from "../types/species";
import { SafeImage } from "./SafeImage";

interface HomePageProps {
  onStartUpload: () => void;
  onSelectSpecies: (item: FeaturedSpeciesItem) => void;
  language: AppLanguage;
  t: Translations;
}

type GuideFilter = "all" | "plants" | "animals";

export function HomePage({ onStartUpload, onSelectSpecies, language, t }: HomePageProps) {
  const [filter, setFilter] = useState<GuideFilter>("all");
  const speciesList = getFeaturedSpecies(language);

  const filteredSpecies = speciesList.filter((item) => {
    if (filter === "all") return true;
    const isAnimal = item.id === "philippine-eagle" || item.id === "philippine-tarsier";
    return filter === "animals" ? isAnimal : !isAnimal;
  });

  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#287246] dark:text-[#6EE7A0] mb-3">
              {t.home.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#132A1B] dark:text-[#EAF4EC] leading-[1.12] text-balance">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed max-w-xl">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartUpload}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-base font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480]"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                {t.home.uploadCta}
              </button>
              <a
                href="#species-guide"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-base font-medium text-[#132A1B] dark:text-[#EAF4EC] hover:text-[#287246] dark:hover:text-[#6EE7A0] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.home.exploreGuide}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative overflow-hidden rounded-2xl border border-[#C5DBC6] dark:border-[#284533] bg-[#DDECDF] dark:bg-[#16291D] flex-1 min-h-[280px] sm:min-h-[360px]">
              <SafeImage
                src={HERO_RAINFOREST_IMAGE}
                alt={t.home.heroImageAlt}
                className="w-full h-full lg:h-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#395944] dark:text-[#96B59F]">
              {t.home.heroCaption}
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#C5DBC6] dark:border-[#243E2D] bg-[#E1EFE0] dark:bg-[#13241A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] text-balance">
              {t.home.stepsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-xl p-6">
              <p className="text-sm font-semibold text-[#287246] dark:text-[#6EE7A0] mb-2">
                {t.home.step1Tag}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#132A1B] dark:text-[#EAF4EC] mb-2">
                {t.home.step1Title}
              </h3>
              <p className="text-sm sm:text-base text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                {t.home.step1Desc}
              </p>
            </div>

            <div className="bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-xl p-6">
              <p className="text-sm font-semibold text-[#287246] dark:text-[#6EE7A0] mb-2">
                {t.home.step2Tag}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#132A1B] dark:text-[#EAF4EC] mb-2">
                {t.home.step2Title}
              </h3>
              <p className="text-sm sm:text-base text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                {t.home.step2Desc}
              </p>
            </div>

            <div className="bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-xl p-6">
              <p className="text-sm font-semibold text-[#287246] dark:text-[#6EE7A0] mb-2">
                {t.home.step3Tag}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#132A1B] dark:text-[#EAF4EC] mb-2">
                {t.home.step3Title}
              </h3>
              <p className="text-sm sm:text-base text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                {t.home.step3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Philippine Species Guide */}
      <section
        id="species-guide"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] text-balance">
              {t.home.guideTitle}
            </h2>
            <p className="mt-2.5 text-base text-[#2F4E3A] dark:text-[#B8D0BF]">
              {t.home.guideSubtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter species guide"
            className="inline-flex items-center gap-1 p-1 bg-[#DCECD9] dark:bg-[#182F21] border border-[#C5DBC6] dark:border-[#284533] rounded-lg self-start"
          >
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === "all"
                  ? "bg-[#F8FCF7] dark:bg-[#244430] text-[#132A1B] dark:text-[#EAF4EC] shadow-xs"
                  : "text-[#2F4E3A] dark:text-[#96B59F] hover:text-[#132A1B] dark:hover:text-[#EAF4EC]"
              }`}
            >
              {t.home.filterAll}
            </button>
            <button
              type="button"
              onClick={() => setFilter("plants")}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === "plants"
                  ? "bg-[#F8FCF7] dark:bg-[#244430] text-[#132A1B] dark:text-[#EAF4EC] shadow-xs"
                  : "text-[#2F4E3A] dark:text-[#96B59F] hover:text-[#132A1B] dark:hover:text-[#EAF4EC]"
              }`}
            >
              {t.home.filterPlants}
            </button>
            <button
              type="button"
              onClick={() => setFilter("animals")}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === "animals"
                  ? "bg-[#F8FCF7] dark:bg-[#244430] text-[#132A1B] dark:text-[#EAF4EC] shadow-xs"
                  : "text-[#2F4E3A] dark:text-[#96B59F] hover:text-[#132A1B] dark:hover:text-[#EAF4EC]"
              }`}
            >
              {t.home.filterAnimals}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredSpecies.map((item) => (
            <article
              key={item.id}
              className="group bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-xl overflow-hidden flex flex-col transition-colors hover:border-[#8AB891] dark:hover:border-[#497E5B]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#DDECDF] dark:bg-[#1D3526]">
                <SafeImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#395944] dark:text-[#96B59F] mb-1.5">
                  <span>{item.profile.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{t.presenceLabels[item.profile.philippinePresence]}</span>
                </p>

                <h3 className="font-display text-xl font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
                  {item.profile.commonName}
                </h3>

                {item.profile.localNames.length > 0 && (
                  <p className="text-xs text-[#395944] dark:text-[#96B59F] mt-0.5 italic">
                    {item.profile.localNames[0]} ({item.profile.scientificName})
                  </p>
                )}

                <p className="mt-3 text-sm text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed flex-1">
                  {item.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-[#DCECD9] dark:border-[#243E2D]">
                  <button
                    type="button"
                    onClick={() => onSelectSpecies(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#287246] dark:text-[#6EE7A0] hover:text-[#1E5936] dark:hover:text-[#9DF0BE] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {t.home.readProfile}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="border-t border-[#C5DBC6] dark:border-[#243E2D] bg-[#E1EFE0] dark:bg-[#13241A]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] text-balance">
                {t.home.aboutTitle}
              </h2>
              <p className="mt-4 text-base text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed max-w-2xl">
                {t.home.aboutDesc}
              </p>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-xl p-6 w-full max-w-md">
                <h3 className="font-display text-lg font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
                  {t.home.readyCardTitle}
                </h3>
                <p className="mt-2 text-sm text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                  {t.home.readyCardDesc}
                </p>
                <button
                  type="button"
                  onClick={onStartUpload}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  {t.home.readyCardCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

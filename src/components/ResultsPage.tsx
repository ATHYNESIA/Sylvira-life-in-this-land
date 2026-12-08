import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  Info,
  MapPin,
  ShieldCheck,
  Sprout,
  Upload,
} from "lucide-react";
import type { Translations } from "../i18n/translations";
import type { SpeciesIdentification } from "../types/species";
import { SafeImage } from "./SafeImage";

interface ResultsPageProps {
  imageUrl: string;
  result: SpeciesIdentification;
  isSample: boolean;
  onIdentifyAnother: () => void;
  onBackHome: (sectionId?: string) => void;
  t: Translations;
}

function ConservationBadgeContent({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  if (
    normalized.includes("critically") ||
    normalized.includes("endangered") ||
    normalized.includes("nanganganib") ||
    normalized.includes("peligro") ||
    normalized.includes("namiligro")
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#9A3412] dark:text-[#FDBA74]">
        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  if (
    normalized.includes("vulnerable") ||
    normalized.includes("near threatened") ||
    normalized.includes("malapit") ||
    normalized.includes("duol")
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#92400E] dark:text-[#FDE047]">
        <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold text-[#287246] dark:text-[#6EE7A0]">
      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function ResultsPage({
  imageUrl,
  result,
  isSample,
  onIdentifyAnother,
  onBackHome,
  t,
}: ResultsPageProps) {
  const presenceLabel =
    t.presenceLabels[result.philippinePresence] || result.philippinePresence;

  if (!result.isPlantOrAnimal) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <button
          type="button"
          onClick={() => onBackHome()}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2F4E3A] dark:text-[#B8D0BF] hover:text-[#132A1B] dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.results.backHome}
        </button>

        <div className="mt-6 bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#C5DBC6] dark:border-[#284533] bg-[#DDECDF] dark:bg-[#1D3526]">
              <SafeImage
                src={imageUrl}
                alt={t.results.uploadedPhoto}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-sm font-medium text-[#92400E] dark:text-[#FDE047]">
              {t.results.noOrganismKicker}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] mt-2 text-balance">
              {t.results.noOrganismTitle}
            </h1>
            <p className="mt-3 text-base text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
              {result.notOrganismMessage || t.results.noOrganismDefault}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onIdentifyAnother}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                {t.results.uploadDifferentBtn}
              </button>
              <button
                type="button"
                onClick={() => onBackHome("species-guide")}
                className="px-4 py-3 text-sm sm:text-base font-medium text-[#132A1B] dark:text-[#EAF4EC] hover:bg-[#E1EFE0] dark:hover:bg-[#1F3B29] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.results.browseGuideBtn}
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#C5DBC6] dark:border-[#243E2D]">
        <button
          type="button"
          onClick={() => onBackHome()}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2F4E3A] dark:text-[#B8D0BF] hover:text-[#132A1B] dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.results.backHome}
        </button>

        <button
          type="button"
          onClick={onIdentifyAnother}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Upload className="w-4 h-4" aria-hidden="true" />
          {t.results.identifyAnotherBtn}
        </button>
      </div>

      {/* Main 2-Column Editorial Results Layout */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Photo + At-a-Glance Reference Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
          <div>
            <div className="overflow-hidden rounded-2xl border border-[#C5DBC6] dark:border-[#284533] bg-[#DDECDF] dark:bg-[#1D3526]">
              <SafeImage
                src={imageUrl}
                alt={result.commonName}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#395944] dark:text-[#96B59F]">
              <span>{isSample ? t.results.featuredSpecimen : t.results.uploadedPhoto}</span>
              <span aria-hidden="true"> · </span>
              <span>{result.matchClarity}</span>
            </p>
          </div>

          <div className="bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-[#132A1B] dark:text-[#EAF4EC] pb-3 border-b border-[#DCECD9] dark:border-[#243E2D]">
              {t.results.quickFacts}
            </h2>

            <dl className="divide-y divide-[#DCECD9] dark:divide-[#243E2D] text-sm">
              <div className="py-3.5">
                <dt className="text-xs font-medium text-[#395944] dark:text-[#96B59F]">
                  {t.results.localNamesLabel}
                </dt>
                <dd className="mt-1 text-[#132A1B] dark:text-[#EAF4EC] font-medium">
                  {result.localNames.length > 0
                    ? result.localNames.join(", ")
                    : t.results.noLocalNames}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs font-medium text-[#395944] dark:text-[#96B59F]">
                  {t.results.scientificNameLabel}
                </dt>
                <dd className="mt-1 text-[#132A1B] dark:text-[#EAF4EC] italic">
                  {result.scientificName}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs font-medium text-[#395944] dark:text-[#96B59F]">
                  {t.results.inPhilippinesLabel}
                </dt>
                <dd className="mt-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
                    <Compass
                      className="w-4 h-4 text-[#287246] dark:text-[#6EE7A0] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{presenceLabel}</span>
                  </span>
                  <p className="mt-1 text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                    {result.philippinePresenceNote}
                  </p>
                </dd>
              </div>

              <div className="pt-3.5">
                <dt className="text-xs font-medium text-[#395944] dark:text-[#96B59F]">
                  {t.results.conservationLabel}
                </dt>
                <dd className="mt-1">
                  <ConservationBadgeContent status={result.conservationStatus} />
                  <p className="mt-1 text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                    {result.conservationPlainNote}
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </aside>

        {/* Right Column: Accessible Plain-Language Reading Column */}
        <article className="lg:col-span-7 max-w-2xl">
          <p className="text-sm font-medium text-[#287246] dark:text-[#6EE7A0]">
            <span>{result.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{presenceLabel}</span>
          </p>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] mt-2 leading-tight text-balance">
            {result.commonName}
          </h1>

          {result.localNames.length > 0 && (
            <p className="mt-2 text-base sm:text-lg text-[#2F4E3A] dark:text-[#B8D0BF]">
              {t.results.alsoCalled}{" "}
              <span className="font-medium text-[#132A1B] dark:text-[#EAF4EC]">
                {result.localNames.join(", ")}
              </span>
            </p>
          )}

          <p className="mt-6 text-base sm:text-lg text-[#1F3A28] dark:text-[#D5E7DA] leading-relaxed">
            {result.shortStory}
          </p>

          {/* Where it lives */}
          <section className="mt-9 pt-8 border-t border-[#C5DBC6] dark:border-[#243E2D]">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] flex items-center gap-2.5">
              <MapPin
                className="w-5 h-5 text-[#287246] dark:text-[#6EE7A0] shrink-0"
                aria-hidden="true"
              />
              {t.results.whereItLivesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-[#294433] dark:text-[#B8D0BF]">
              {result.whereInPhilippines.map((place, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#287246] dark:bg-[#6EE7A0] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{place}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* How to recognize it */}
          <section className="mt-9 pt-8 border-t border-[#C5DBC6] dark:border-[#243E2D]">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] flex items-center gap-2.5">
              <Sprout
                className="w-5 h-5 text-[#287246] dark:text-[#6EE7A0] shrink-0"
                aria-hidden="true"
              />
              {t.results.howToRecognizeTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-[#294433] dark:text-[#B8D0BF]">
              {result.howToRecognize.map((clue, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#287246] dark:bg-[#6EE7A0] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{clue}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Did you know */}
          {result.didYouKnow && (
            <section className="mt-9 bg-[#DCECD9] dark:bg-[#193022] border border-[#C5DBC6] dark:border-[#284533] rounded-xl p-6">
              <h2 className="font-display text-lg font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
                {t.results.didYouKnowTitle}
              </h2>
              <p className="mt-2 text-base text-[#243D2D] dark:text-[#D5E7DA] leading-relaxed">
                {result.didYouKnow}
              </p>
            </section>
          )}

          {/* Gentle Stewardship */}
          <section className="mt-9 pt-8 border-t border-[#C5DBC6] dark:border-[#243E2D]">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] flex items-center gap-2.5">
              <ShieldCheck
                className="w-5 h-5 text-[#287246] dark:text-[#6EE7A0] shrink-0"
                aria-hidden="true"
              />
              {t.results.stewardshipTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-[#294433] dark:text-[#B8D0BF]">
              {result.stewardshipTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#287246] dark:bg-[#6EE7A0] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Bottom Actions */}
          <div className="mt-10 pt-8 border-t border-[#C5DBC6] dark:border-[#243E2D] flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onIdentifyAnother}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              {t.results.identifyAnotherBtn}
            </button>
            <button
              type="button"
              onClick={() => onBackHome("species-guide")}
              className="px-5 py-3 text-base font-medium text-[#132A1B] dark:text-[#EAF4EC] bg-[#F8FCF7] dark:bg-[#1A3323] border border-[#9EC4A2] dark:border-[#345C42] hover:bg-[#E1EFE0] dark:hover:bg-[#23432E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.results.exploreGuideBtn}
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}

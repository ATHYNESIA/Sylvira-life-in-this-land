import { AlertCircle, ArrowLeft, Camera, ImagePlus, Loader2, Search } from "lucide-react";
import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { getFeaturedSpecies } from "../data/featuredSpecies";
import type { Translations } from "../i18n/translations";
import type { AppLanguage, FeaturedSpeciesItem, SpeciesIdentification } from "../types/species";
import {
  prepareFileForUpload,
  prepareSampleUrlForUpload,
  type PreparedImage,
} from "../utils/imageHelper";
import { SafeImage } from "./SafeImage";

interface UploadPageProps {
  onBackHome: () => void;
  onIdentificationSuccess: (previewUrl: string, result: SpeciesIdentification, isSample: boolean) => void;
  language: AppLanguage;
  t: Translations;
}

export function UploadPage({
  onBackHome,
  onIdentificationSuccess,
  language,
  t,
}: UploadPageProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedImage, setSelectedImage] = useState<PreparedImage | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sampleSpecies = getFeaturedSpecies(language);

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setErrorMessage(null);
    setIsPreparing(true);

    try {
      const prepared = await prepareFileForUpload(file);
      setSelectedImage(prepared);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Could not read that image. Please try another file."
      );
    } finally {
      setIsPreparing(false);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    void handleFileSelected(file);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    void handleFileSelected(file);
  };

  const runIdentification = async (imageToIdentify: PreparedImage, isSample: boolean) => {
    setErrorMessage(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch("/api/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: imageToIdentify.base64,
          mimeType: imageToIdentify.mimeType,
          language,
        }),
      });

      const payload = (await response.json()) as {
        result?: SpeciesIdentification;
        error?: string;
      };

      if (!response.ok || !payload.result) {
        throw new Error(
          payload.error || "Unable to identify this photo right now. Please try again."
        );
      }

      onIdentificationSuccess(imageToIdentify.previewUrl, payload.result, isSample);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong while checking the photo. Please try again."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSampleClick = async (item: FeaturedSpeciesItem) => {
    if (isAnalyzing || isPreparing) return;
    setErrorMessage(null);
    setIsPreparing(true);

    try {
      const prepared = await prepareSampleUrlForUpload(item.imageUrl, item.id);
      setSelectedImage(prepared);
      setIsPreparing(false);
      await runIdentification(prepared, true);
    } catch (err) {
      setIsPreparing(false);
      setErrorMessage(
        err instanceof Error ? err.message : "Could not load sample photo. Please try again."
      );
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <button
          type="button"
          onClick={onBackHome}
          disabled={isAnalyzing}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2F4E3A] dark:text-[#B8D0BF] hover:text-[#132A1B] dark:hover:text-white transition-colors cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.upload.backHome}
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#132A1B] dark:text-[#EAF4EC] mt-4 text-balance">
          {t.upload.title}
        </h1>
        <p className="mt-2.5 text-base text-[#2F4E3A] dark:text-[#B8D0BF] max-w-2xl">
          {t.upload.subtitle}
        </p>
      </div>

      {/* Hidden inputs for file picker & mobile camera */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="sr-only"
        aria-label={t.upload.choosePhoto}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleInputChange}
        className="sr-only"
        aria-label={t.upload.takePhoto}
      />

      {/* Error alert (always explicit icon + text, never hue-only) */}
      {errorMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#D98276] dark:border-[#7F3430] bg-[#FDF3F2] dark:bg-[#2C1515] px-4 py-3.5 text-[#7F1D1D] dark:text-[#FECACA]"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm leading-relaxed">
            <p className="font-semibold">{t.upload.errorTitle}</p>
            <p className="mt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Upload / Preview Workspace */}
      <section className="bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] rounded-2xl p-5 sm:p-8">
        {!selectedImage ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border-2 border-dashed px-6 py-12 sm:py-16 text-center transition-colors ${
              isDragging
                ? "border-[#287246] dark:border-[#58C480] bg-[#D8ECD8] dark:bg-[#1E3B28]"
                : "border-[#9EC4A2] dark:border-[#345C42] bg-[#EDF5EC] dark:bg-[#112217] hover:border-[#287246] dark:hover:border-[#58C480]"
            }`}
          >
            <div className="mx-auto w-14 h-14 rounded-full bg-[#D5EAD6] dark:bg-[#1F3D2A] text-[#287246] dark:text-[#6EE7A0] flex items-center justify-center mb-4">
              {isPreparing ? (
                <Loader2 className="w-6 h-6 animate-spin" aria-hidden="true" />
              ) : (
                <ImagePlus className="w-6 h-6" aria-hidden="true" />
              )}
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
              {isPreparing ? t.upload.preparingTitle : t.upload.dropTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2F4E3A] dark:text-[#B8D0BF] max-w-md mx-auto">
              {t.upload.dropDesc}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={isPreparing}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                {t.upload.choosePhoto}
              </button>

              <button
                type="button"
                disabled={isPreparing}
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-[#132A1B] dark:text-[#EAF4EC] bg-[#F8FCF7] dark:bg-[#1A3323] border border-[#9EC4A2] dark:border-[#345C42] hover:bg-[#E1EFE0] dark:hover:bg-[#23432E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                {t.upload.takePhoto}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#C5DBC6] dark:border-[#284533] bg-[#DDECDF] dark:bg-[#1D3526]">
                <SafeImage
                  src={selectedImage.previewUrl}
                  alt={t.upload.selectedAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <p
                className="mt-2 text-xs text-[#395944] dark:text-[#96B59F] truncate"
                title={selectedImage.fileName}
              >
                {t.upload.selectedFile}: {selectedImage.fileName}
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-2xl font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
                {isAnalyzing ? t.upload.analyzingTitle : t.upload.readyTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#2F4E3A] dark:text-[#B8D0BF] leading-relaxed">
                {isAnalyzing ? t.upload.analyzingDesc : t.upload.readyDesc}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => void runIdentification(selectedImage, false)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-white bg-[#287246] hover:bg-[#1E5936] dark:bg-[#2A7B4B] dark:hover:bg-[#339159] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      {t.upload.identifyingBtn}
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" aria-hidden="true" />
                      {t.upload.identifyBtn}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => {
                    setSelectedImage(null);
                    setErrorMessage(null);
                  }}
                  className="px-4 py-3 text-sm sm:text-base font-medium text-[#2F4E3A] dark:text-[#B8D0BF] hover:text-[#132A1B] dark:hover:text-white hover:bg-[#E1EFE0] dark:hover:bg-[#1F3B29] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {t.upload.chooseAnotherBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Helpful photo tips */}
        <div className="mt-7 pt-6 border-t border-[#DCECD9] dark:border-[#243E2D] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#2F4E3A] dark:text-[#B8D0BF]">
          <div>
            <p className="font-semibold text-[#132A1B] dark:text-[#EAF4EC]">{t.upload.tip1Title}</p>
            <p className="mt-0.5">{t.upload.tip1Desc}</p>
          </div>
          <div>
            <p className="font-semibold text-[#132A1B] dark:text-[#EAF4EC]">{t.upload.tip2Title}</p>
            <p className="mt-0.5">{t.upload.tip2Desc}</p>
          </div>
          <div>
            <p className="font-semibold text-[#132A1B] dark:text-[#EAF4EC]">{t.upload.tip3Title}</p>
            <p className="mt-0.5">{t.upload.tip3Desc}</p>
          </div>
        </div>
      </section>

      {/* Try a sample photo */}
      <section className="mt-12">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#132A1B] dark:text-[#EAF4EC]">
          {t.upload.sampleTitle}
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-[#2F4E3A] dark:text-[#B8D0BF]">
          {t.upload.sampleSubtitle}
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {sampleSpecies.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={isAnalyzing || isPreparing}
              onClick={() => void handleSampleClick(item)}
              className="group text-left bg-[#F8FCF7] dark:bg-[#16291D] border border-[#C5DBC6] dark:border-[#284533] hover:border-[#287246] dark:hover:border-[#58C480] rounded-xl overflow-hidden transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287246] dark:focus-visible:outline-[#58C480]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#DDECDF] dark:bg-[#1D3526]">
                <SafeImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-[#132A1B] dark:text-[#EAF4EC] truncate">
                  {item.profile.commonName}
                </p>
                <p className="text-xs text-[#395944] dark:text-[#96B59F] mt-0.5 truncate">
                  {t.upload.testThisPhoto}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

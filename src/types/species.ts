export type AppLanguage = "en" | "fil" | "ceb";
export type AppTheme = "light" | "dark";

export type PhilippinePresence =
  | "Endemic to the Philippines"
  | "Native to the Philippines"
  | "Cultivated or Introduced in the Philippines"
  | "Not native to the Philippines";

export interface SpeciesIdentification {
  isPlantOrAnimal: boolean;
  notOrganismMessage?: string;
  commonName: string;
  localNames: string[];
  scientificName: string;
  category: string;
  matchClarity: string;
  philippinePresence: PhilippinePresence;
  philippinePresenceNote: string;
  conservationStatus: string;
  conservationPlainNote: string;
  whereInPhilippines: string[];
  howToRecognize: string[];
  shortStory: string;
  stewardshipTips: string[];
  didYouKnow: string;
}

export interface FeaturedSpeciesItem {
  id: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  profile: SpeciesIdentification;
}

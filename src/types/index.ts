export type ReasonCategory =
  | "hogwarts"
  | "booktok"
  | "seven-stars"
  | "distance"
  | "college"
  | "google-meet"
  | "hot-professor"
  | "unfinished-movies"
  | "future"
  | "what-matters";

export interface Reason {
  id: number;
  title: string;
  category: ReasonCategory;
  message: string;
  discovered: boolean;
  isFinale: boolean;
  isPersonalised: boolean;
  variantStyle?: "parchment" | "ivory" | "wax-sealed" | "annotated";
  handwrittenNote?: string;
}

export interface Letter {
  id: string;
  title: string;
  category: "hogwarts" | "bts" | "open-when" | "finale" | "secret";
  subtitle?: string;
  content: string[];
  signature?: string;
  atmosphere?: string;
  unlocked?: boolean;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  date?: string;
  image?: string;
  locationLabel?: string;
  category: string;
  isFeatured: boolean;
}

export interface AppreciationNote {
  id: number;
  title: string;
  reason: string;
  category: "mind" | "heart" | "quirk" | "magic" | "us";
}

export interface EasterEgg {
  id: string;
  title: string;
  trigger: string;
  description: string;
  discovered: boolean;
  secretPayload?: string;
}

export interface ExperienceState {
  hasEnteredUniverse: boolean;
  activeWorld: string; // "portal" | "awakens" | "observatory" | "hogwarts" | "seven-stars" | "reasons" | "museum" | "room-of-requirement" | "cinema" | "finale"
  visitedWorlds: string[];
  discoveredReasonIds: number[];
  hasOpenedReasonsIntro: boolean;
  openedLetterIds: string[];
  discoveredEasterEggIds: string[];
  visitedStarIds: string[];
  audioMuted: boolean;
  ambientSoundPlaying: boolean;
  performanceTier: "ultra" | "balanced" | "lite";
  favouriteAppreciations: number[];
  sortingHatHouse?: "Gryffindor" | "Ravenclaw" | "Hufflepuff" | "Slytherin";
  adminMode: boolean;
}

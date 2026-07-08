export type ConceptId =
  | "conduction"
  | "good-conductors"
  | "insulators"
  | "convection-air"
  | "convection-water"
  | "land-sea-breeze"
  | "radiation"
  | "water-cycle"
  | "infiltration"
  | "groundwater"
  | "aquifer"
  | "water-conservation";

export type ZoneId = "home" | "lab" | "coast" | "earth";

export type MiniGameType =
  | "warm-welcome"
  | "conduction-pins"
  | "conductor-sorter"
  | "hot-air-cup"
  | "smoke-signal"
  | "water-convection"
  | "breeze-switch"
  | "radiation-rays"
  | "heat-trio"
  | "water-cycle"
  | "seepage-race"
  | "aquifer-builder"
  | "ice-stupa"
  | "lassi-cooler"
  | "paper-metal"
  | "spiral-spinner"
  | "thermometer-tilt";

export type LevelConfig = {
  id: string;
  order: number;
  title: string;
  zone: ZoneId;
  conceptIds: ConceptId[];
  stickerId: string;
  estimatedMinutes: number;
  miniGame: MiniGameType;
  introPrompt: string;
  successPrompt: string;
  hintPrompts: string[];
  assetPack: string;
  bonus?: boolean;
};

export type Sticker = {
  id: string;
  name: string;
  emoji: string;
  color: string;
};

export type Concept = {
  id: ConceptId;
  label: string;
  icon: string;
  summary: string;
};

export type MasteryScore = 0 | 1 | 2 | 3;

/** Result reported by a mini-game when the player finishes it. */
export type LevelResult = {
  hintsUsed: number;
  retries: number;
};

export type LevelComponentProps = {
  level: LevelConfig;
  onComplete: (result: LevelResult) => void;
};

export type Screen =
  | "home"
  | "world-map"
  | "level"
  | "level-complete"
  | "sticker-book"
  | "settings"
  | "credits";

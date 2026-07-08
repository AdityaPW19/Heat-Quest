import type { ZoneId } from "../game/gameTypes";

export type ZoneInfo = {
  id: ZoneId;
  name: string;
  emoji: string;
  bg: string;
};

export const zones: Record<ZoneId, ZoneInfo> = {
  home: {
    id: "home",
    name: "Home & Fireplace",
    emoji: "🏠",
    bg: "linear-gradient(180deg,#fff1d6,#ffe0c2)",
  },
  lab: {
    id: "lab",
    name: "Air & Water Lab",
    emoji: "🧪",
    bg: "linear-gradient(180deg,#e6f6fb,#d5eefb)",
  },
  coast: {
    id: "coast",
    name: "Coast & Sky",
    emoji: "🌊",
    bg: "linear-gradient(180deg,#dff2ff,#cfeadd)",
  },
  earth: {
    id: "earth",
    name: "Earth & Ladakh",
    emoji: "🏔️",
    bg: "linear-gradient(180deg,#efe4cf,#e2d3b6)",
  },
};

export const zoneOrder: ZoneId[] = ["home", "lab", "coast", "earth"];

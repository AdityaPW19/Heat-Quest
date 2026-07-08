import type { ZoneId } from "../game/gameTypes";

export type ZoneInfo = {
  id: ZoneId;
  name: string;
  emoji: string;
  bg: string;
  border: string;
  textColor: string;
};

export const zones: Record<ZoneId, ZoneInfo> = {
  home: {
    id: "home",
    name: "Home & Fireplace",
    emoji: "🏠",
    bg: "linear-gradient(180deg,#fff1d6,#ffe0c2)",
    border: "#c87820",
    textColor: "#6b3200",
  },
  lab: {
    id: "lab",
    name: "Air & Water Lab",
    emoji: "🧪",
    bg: "linear-gradient(180deg,#d5eefb,#c0e0f8)",
    border: "#3a7fb0",
    textColor: "#1a3d5c",
  },
  coast: {
    id: "coast",
    name: "Coast & Sky",
    emoji: "🌊",
    bg: "linear-gradient(180deg,#c8f0e4,#b8e8d8)",
    border: "#1a8060",
    textColor: "#0d3d2e",
  },
  earth: {
    id: "earth",
    name: "Earth & Ladakh",
    emoji: "🏔️",
    bg: "linear-gradient(180deg,#efe4cf,#dfd0b0)",
    border: "#8b6a30",
    textColor: "#4a2e0a",
  },
};

export const zoneOrder: ZoneId[] = ["home", "lab", "coast", "earth"];

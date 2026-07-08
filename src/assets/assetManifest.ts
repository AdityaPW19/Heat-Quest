/**
 * Logical asset manifest. Components reference assets by logical id so that
 * production art can replace these placeholders without touching game logic.
 *
 * Placeholders currently render as emoji/SVG in-component. When real art is
 * ready, point these ids at files (e.g. "/assets/objects/metal-strip.svg").
 */
export const assets = {
  characters: {
    pema: "👧",
    palden: "👦",
    grandfather: "👴",
  },
  objects: {
    sun: "☀️",
    moon: "🌙",
    candle: "🕯️",
    fire: "🔥",
    metalPan: "🍳",
    beaker: "🧪",
    cup: "🥤",
    cloud: "☁️",
    iceStupa: "🧊",
  },
} as const;

export type AssetManifest = typeof assets;

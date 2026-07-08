# Asset Replacement Guide

The game ships with **placeholder visuals** (emoji, CSS and inline SVG) so it is
fully playable today. Production art can be added without touching game logic.

## How placeholders work

- Characters, objects and stickers render as emoji/SVG directly in components.
- Logical asset ids live in `src/assets/assetManifest.ts`.
- Sticker metadata (emoji + colour) lives in `src/data/stickers.ts`.

## Replacing with real art

1. Drop SVG/PNG files under `public/assets/...`.
2. Point the matching id in `assetManifest.ts` at the file path, e.g.
   `metalStrip: "/assets/objects/metal-strip.svg"`.
3. Swap the emoji render in the relevant component/`stickers.ts` for an
   `<img src={assets.objects.metalStrip} />`.

Because levels are data-driven, no gameplay code needs to change when art is
swapped — only the manifest and the small render sites.

## Audio

Sound effects are synthesised at runtime via the WebAudio API in
`src/services/audioManager.ts` (no files required). To use recorded audio,
replace `playSound` recipes with `Audio` element playback keyed by the same
`SoundName` values.

# Heat Quest: Pema & Palden's Nature Lab

A mobile-first, hyper-casual educational web game that turns the Class 7 chapter
**"Heat Transfer in Nature"** into a chain of playful "tap, drag, watch, discover"
mini-experiments. Kids help Pema and Palden explore how heat moves through nature
and how water travels through the Earth — no long reading, no punishment, just
curiosity and stickers.

Built with **Vite + React + TypeScript + Zustand**. Every concept is introduced
through interaction _before_ its scientific label.

## Quick start

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # run oxlint
```

## Gameplay

Travel the **Nature Trail** through four zones, each ending with a sticker in the
**Nature Lab Passport**:

1. **Home & Fireplace** — conduction, conductors/insulators, radiation
2. **Air & Water Lab** — convection in air and water
3. **Coast & Sky** — land/sea breeze, radiation, water cycle
4. **Earth & Ladakh** — infiltration, groundwater, aquifers, ice stupa

Finishing the trail unlocks four **bonus experiments** (Lassi Cooler,
Paper-on-Metal, Spiral Spinner, Thermometer Tilt).

### Levels

| # | Level | Concept | Sticker |
|---|-------|---------|---------|
| 0 | Warm Welcome | heat in daily life | Curious Explorer |
| 1 | The Falling Pin Relay | conduction | Conduction Spark |
| 2 | Pan Maker | conductors & insulators | Insulator Shield |
| 3 | Cup Lift | convection in air | Air Lift |
| 4 | Smoke Signal | hot gases rise | Smoke Scout |
| 5 | Colour Current Beaker | convection in water | Current Swirl |
| 6 | Beach Breeze Switch | land & sea breeze | Breeze Builder |
| 7 | Ray Rider | radiation | Radiant Sun |
| 8 | Three-Way Thukpa | combined heat transfer | Heat Trio |
| 9 | Cloud Courier | water cycle | Cloud Courier |
| 10 | Seepage Race | infiltration | Seepage Racer |
| 11 | Aquifer Builder | groundwater & aquifers | Aquifer Gem |
| 12 | Ice Stupa Finale | water conservation | Ice Stupa Star |

## Architecture

The game is **data-driven**: levels, concepts, stickers and prompts live in
`src/data/`, and each mini-game maps to a component via a registry in
`src/game/LevelManager.tsx`.

```txt
src/
├── app/          App root, providers, error boundary
├── game/         Shell, world map, level manager/frame, engine, progression
├── screens/      Home, onboarding, sticker book, settings, credits
├── levels/       One folder per mini-game (+ bonus/)
├── components/   Reusable UI (Button, PromptBubble, FeedbackToast, ...)
├── data/         concepts, levels, stickers, zones (single source of truth)
├── store/        Zustand stores (player progress + settings, UI navigation)
├── services/     audio (WebAudio synth), haptics, learning metrics
├── hooks/        settings sync, reduced-motion
└── styles/       design tokens, globals, animations
```

### State layers

- **Persistent player state** (`usePlayerStore`, saved to `localStorage`):
  completed levels, stickers, hidden per-concept mastery scores, and settings.
- **UI/session state** (`useUiStore`): current screen, active level, pause.
- **Level interaction state**: owned locally by each mini-game component.

### Learning metrics

Lightweight, local-only events (`level_started`, `prediction_made`,
`interaction_retry`, `hint_used`, `level_completed`, ...) are stored in
`localStorage` under `heat-quest-metrics` for future teacher dashboards.

## Design principles

- Learning through play over reading and answering
- One concept + one main gesture per level
- Positive, never-scolding feedback; mistakes are learning moments
- No lives, ads, timers, streaks, leaderboards or scarcity mechanics
- Accessible: reduced motion, high contrast, large text, mute, tap-to-select
  (no drag required), icons + labels, safe-area support

## Placeholder assets

Visuals currently use emoji/CSS/SVG placeholders. `src/assets/assetManifest.ts`
holds logical asset ids so production art can be swapped in without changing
game logic.

## Safety

Real experiments involving candles, heat and water need adult supervision. The
game presents everything as a **virtual lab** and never instructs children to
handle fire directly.

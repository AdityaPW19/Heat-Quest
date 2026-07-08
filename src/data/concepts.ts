import type { Concept, ConceptId } from "../game/gameTypes";

export const concepts: Record<ConceptId, Concept> = {
  conduction: {
    id: "conduction",
    label: "Conduction",
    icon: "🔗",
    summary:
      "Heat travels from the hotter part to the colder part through contact. The particles stay in place and pass heat along.",
  },
  "good-conductors": {
    id: "good-conductors",
    label: "Good Conductors",
    icon: "🍳",
    summary:
      "Metals let heat pass through easily, so they are great for cooking utensils.",
  },
  insulators: {
    id: "insulators",
    label: "Insulators",
    icon: "🧤",
    summary:
      "Wood, glass, clay, air and wool slow heat down. They are poor conductors, or insulators.",
  },
  "convection-air": {
    id: "convection-air",
    label: "Convection (Air)",
    icon: "🎈",
    summary: "Warm air expands, becomes lighter and rises. Cooler air moves in.",
  },
  "convection-water": {
    id: "convection-water",
    label: "Convection (Water)",
    icon: "🌀",
    summary:
      "Heated water rises, cooler water sinks. This makes a circulating current.",
  },
  "land-sea-breeze": {
    id: "land-sea-breeze",
    label: "Land & Sea Breeze",
    icon: "🌊",
    summary:
      "Land heats and cools faster than water, so the breeze changes direction between day and night.",
  },
  radiation: {
    id: "radiation",
    label: "Radiation",
    icon: "☀️",
    summary: "Heat from the Sun or fire can travel without any material medium.",
  },
  "water-cycle": {
    id: "water-cycle",
    label: "Water Cycle",
    icon: "🔁",
    summary:
      "Water evaporates, condenses into clouds, falls as precipitation and returns to water bodies.",
  },
  infiltration: {
    id: "infiltration",
    label: "Infiltration",
    icon: "💧",
    summary: "Surface water seeps down through soil and rocks.",
  },
  groundwater: {
    id: "groundwater",
    label: "Groundwater",
    icon: "🕳️",
    summary: "Water is stored below the surface in pore spaces and openings.",
  },
  aquifer: {
    id: "aquifer",
    label: "Aquifer",
    icon: "🪨",
    summary: "An underground layer of rock and soil that stores groundwater.",
  },
  "water-conservation": {
    id: "water-conservation",
    label: "Water Conservation",
    icon: "❄️",
    summary:
      "Rainwater harvesting, recharge pits and ice stupas help us store and manage water.",
  },
};

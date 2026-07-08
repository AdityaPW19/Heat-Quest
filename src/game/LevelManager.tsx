import { useCallback } from "react";
import type { ComponentType } from "react";
import { levelById } from "../data/levels";
import { useUiStore } from "../store/useUiStore";
import { usePlayerStore } from "../store/usePlayerStore";
import { computeMastery } from "./progression";
import type { LevelComponentProps, LevelResult, MiniGameType } from "./gameTypes";

import { WarmWelcomeLevel } from "../levels/WarmWelcomeLevel/WarmWelcomeLevel";
import { ConductionPinsLevel } from "../levels/ConductionPinsLevel/ConductionPinsLevel";
import { ConductorSorterLevel } from "../levels/ConductorSorterLevel/ConductorSorterLevel";
import { HotAirCupLevel } from "../levels/HotAirCupLevel/HotAirCupLevel";
import { SmokeSignalLevel } from "../levels/SmokeSignalLevel/SmokeSignalLevel";
import { WaterConvectionLevel } from "../levels/WaterConvectionLevel/WaterConvectionLevel";
import { BreezeSwitchLevel } from "../levels/BreezeSwitchLevel/BreezeSwitchLevel";
import { RadiationRaysLevel } from "../levels/RadiationRaysLevel/RadiationRaysLevel";
import { HeatTrioLevel } from "../levels/HeatTrioLevel/HeatTrioLevel";
import { WaterCycleLevel } from "../levels/WaterCycleLevel/WaterCycleLevel";
import { SeepageRaceLevel } from "../levels/SeepageRaceLevel/SeepageRaceLevel";
import { AquiferBuilderLevel } from "../levels/AquiferBuilderLevel/AquiferBuilderLevel";
import { IceStupaLevel } from "../levels/IceStupaLevel/IceStupaLevel";
import { LassiCoolerBonus } from "../levels/bonus/LassiCoolerBonus";
import { PaperMetalBonus } from "../levels/bonus/PaperMetalBonus";
import { SpiralSpinnerBonus } from "../levels/bonus/SpiralSpinnerBonus";
import { ThermometerTiltBonus } from "../levels/bonus/ThermometerTiltBonus";

const registry: Record<MiniGameType, ComponentType<LevelComponentProps>> = {
  "warm-welcome": WarmWelcomeLevel,
  "conduction-pins": ConductionPinsLevel,
  "conductor-sorter": ConductorSorterLevel,
  "hot-air-cup": HotAirCupLevel,
  "smoke-signal": SmokeSignalLevel,
  "water-convection": WaterConvectionLevel,
  "breeze-switch": BreezeSwitchLevel,
  "radiation-rays": RadiationRaysLevel,
  "heat-trio": HeatTrioLevel,
  "water-cycle": WaterCycleLevel,
  "seepage-race": SeepageRaceLevel,
  "aquifer-builder": AquiferBuilderLevel,
  "ice-stupa": IceStupaLevel,
  "lassi-cooler": LassiCoolerBonus,
  "paper-metal": PaperMetalBonus,
  "spiral-spinner": SpiralSpinnerBonus,
  "thermometer-tilt": ThermometerTiltBonus,
};

export function LevelManager() {
  const activeLevelId = useUiStore((s) => s.activeLevelId);
  const finishLevel = useUiStore((s) => s.finishLevel);
  const completeLevel = usePlayerStore((s) => s.completeLevel);

  const level = activeLevelId ? levelById(activeLevelId) : undefined;

  const handleComplete = useCallback(
    (result: LevelResult) => {
      if (!level) return;
      const mastery = computeMastery(result);
      completeLevel(level.id, level.stickerId, level.conceptIds, mastery);
      finishLevel(level.id);
    },
    [level, completeLevel, finishLevel]
  );

  if (!level) return null;
  const Component = registry[level.miniGame];
  return <Component key={level.id} level={level} onComplete={handleComplete} />;
}

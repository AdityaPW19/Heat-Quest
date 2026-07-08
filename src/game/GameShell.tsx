import { useEffect } from "react";
import { useUiStore } from "../store/useUiStore";
import { unlockAudio } from "../services/audioManager";
import { HomeScreen } from "../screens/HomeScreen";
import { WorldMap } from "./WorldMap";
import { LevelManager } from "./LevelManager";
import { LevelComplete } from "./LevelComplete";
import { StickerBookScreen } from "../screens/StickerBookScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { CreditsScreen } from "../screens/CreditsScreen";
import { PauseMenu } from "../components/ui/PauseMenu";

export function GameShell() {
  const screen = useUiStore((s) => s.screen);
  const isPaused = useUiStore((s) => s.isPaused);

  useEffect(() => {
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  return (
    <>
      {screen === "home" && <HomeScreen />}
      {screen === "world-map" && <WorldMap />}
      {screen === "level" && <LevelManager />}
      {screen === "level-complete" && <LevelComplete />}
      {screen === "sticker-book" && <StickerBookScreen />}
      {screen === "settings" && <SettingsScreen />}
      {screen === "credits" && <CreditsScreen />}
      {isPaused && screen === "level" && <PauseMenu />}
    </>
  );
}

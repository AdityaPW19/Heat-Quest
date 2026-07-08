import { useState } from "react";
import { usePlayerStore } from "../store/usePlayerStore";
import { useUiStore } from "../store/useUiStore";
import { ScreenHeader } from "../components/ui/ScreenHeader";
import { Button } from "../components/ui/Button";
import styles from "./SettingsScreen.module.css";

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      className={styles.row}
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
    >
      <span className={styles.rowLabel}>{label}</span>
      <span className={`${styles.switch} ${value ? styles.on : ""}`}>
        <span className={styles.knob} />
      </span>
    </button>
  );
}

export function SettingsScreen() {
  const goHome = useUiStore((s) => s.goHome);
  const settings = usePlayerStore((s) => s.settings);
  const updateSettings = usePlayerStore((s) => s.updateSettings);
  const resetProgress = usePlayerStore((s) => s.resetProgress);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className={styles.wrap}>
      <ScreenHeader title="Settings" onBack={goHome} />
      <div className={styles.list}>
        <Toggle
          label="🔊 Sound effects"
          value={settings.soundEnabled}
          onChange={(v) => updateSettings({ soundEnabled: v })}
        />
        <Toggle
          label="🎵 Music"
          value={settings.musicEnabled}
          onChange={(v) => updateSettings({ musicEnabled: v })}
        />
        <Toggle
          label="🌀 Reduced motion"
          value={settings.reducedMotion}
          onChange={(v) => updateSettings({ reducedMotion: v })}
        />
        <Toggle
          label="🎨 High contrast"
          value={settings.highContrast}
          onChange={(v) => updateSettings({ highContrast: v })}
        />
        <Toggle
          label="🔠 Large text"
          value={settings.textSize === "large"}
          onChange={(v) => updateSettings({ textSize: v ? "large" : "normal" })}
        />

        <div className={styles.reset}>
          {!confirmReset ? (
            <Button variant="ghost" full onClick={() => setConfirmReset(true)}>
              Reset all progress
            </Button>
          ) : (
            <div className={styles.confirm}>
              <p>Erase all stickers and progress?</p>
              <div className={styles.confirmBtns}>
                <Button
                  variant="secondary"
                  onClick={() => setConfirmReset(false)}
                >
                  Keep
                </Button>
                <Button
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                >
                  Reset
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

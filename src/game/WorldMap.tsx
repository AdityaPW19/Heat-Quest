import { Fragment } from "react";
import { mainLevels, bonusLevels } from "../data/levels";
import { zones } from "../data/zones";
import { stickers } from "../data/stickers";
import { usePlayerStore } from "../store/usePlayerStore";
import { useUiStore } from "../store/useUiStore";
import { ScreenHeader } from "../components/ui/ScreenHeader";
import type { LevelConfig, ZoneId } from "./gameTypes";
import natureBg from "../assets/images/nature-background.jpg";
import styles from "./WorldMap.module.css";

/* ── Zone chapter banner ─────────────────────────────────────────── */
function ZoneBanner({ zoneId }: { zoneId: ZoneId }) {
  const zone = zones[zoneId];
  return (
    <div
      className={styles.zoneBanner}
      style={{ background: zone.bg, borderColor: zone.border, boxShadow: `0 4px 0 ${zone.border}` }}
    >
      <span className={styles.zoneBannerEmoji} aria-hidden>{zone.emoji}</span>
      <span className={styles.zoneBannerName} style={{ color: zone.textColor }}>{zone.name}</span>
    </div>
  );
}

/* ── Single level node ───────────────────────────────────────────── */
function LevelNode({ level, side }: { level: LevelConfig; side: "left" | "right" }) {
  const startLevel = useUiStore((s) => s.startLevel);
  const completed = usePlayerStore((s) => s.completedLevelIds.includes(level.id));
  const unlocked = usePlayerStore((s) => s.isLevelUnlocked(level.id));
  const sticker = stickers[level.stickerId];

  return (
    <button
      className={`${styles.node} ${styles[side]} ${completed ? styles.done : ""} ${!unlocked ? styles.locked : unlocked && !completed ? styles.current : ""}`}
      disabled={!unlocked}
      onClick={() => startLevel(level.id)}
      aria-label={`${level.title}${completed ? ", completed" : unlocked ? "" : ", locked"}`}
    >
      <span className={styles.nodeIcon} aria-hidden>
        {completed ? sticker.emoji : unlocked ? "🔬" : "🔒"}
      </span>
      <span className={styles.nodeLabel}>{level.title}</span>
      {completed && (
        <span className={styles.completedBadge} aria-hidden>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path d="M1.5 5L4.5 8L10.5 1.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      )}
    </button>
  );
}

/* ── Main map ────────────────────────────────────────────────────── */
export function WorldMap() {
  const goHome = useUiStore((s) => s.goHome);
  const bonusUnlocked = usePlayerStore((s) => s.bonusUnlocked);
  const completedCount = usePlayerStore((s) => s.completedLevelIds.length);

  return (
    <div className={styles.map} style={{ backgroundImage: `url(${natureBg})` }}>
      <ScreenHeader title="Nature Trail" onBack={goHome} light />

      <div className={styles.scroll}>
        <div className={styles.trail}>

          {mainLevels.map((level, i) => {
            const prev = mainLevels[i - 1];
            const showBanner = !prev || prev.zone !== level.zone;
            const side: "left" | "right" = i % 2 === 0 ? "left" : "right";
            return (
              <Fragment key={level.id}>
                {showBanner && <ZoneBanner zoneId={level.zone} />}
                <LevelNode level={level} side={side} />
              </Fragment>
            );
          })}

          {/* ── Bonus section ── */}
          <div
            className={styles.zoneBanner}
            style={{
              background: "linear-gradient(180deg,#f0e0ff,#e0c8ff)",
              borderColor: "#8040b0",
              boxShadow: "0 4px 0 #8040b0",
            }}
          >
            <span className={styles.zoneBannerEmoji} aria-hidden>🎁</span>
            <span className={styles.zoneBannerName} style={{ color: "#3d1060" }}>Bonus Experiments</span>
          </div>

          {bonusUnlocked ? (
            bonusLevels.map((level, i) => (
              <LevelNode
                key={level.id}
                level={level}
                side={(mainLevels.length + i) % 2 === 0 ? "left" : "right"}
              />
            ))
          ) : (
            <div className={styles.bonusLock}>
              <span aria-hidden>🔒</span>
              <p>Complete the trail ({completedCount}/{mainLevels.length}) to unlock</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

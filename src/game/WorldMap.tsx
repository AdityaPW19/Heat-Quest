import { mainLevels, bonusLevels } from "../data/levels";
import { zones, zoneOrder } from "../data/zones";
import { stickers } from "../data/stickers";
import { usePlayerStore } from "../store/usePlayerStore";
import { useUiStore } from "../store/useUiStore";
import { ScreenHeader } from "../components/ui/ScreenHeader";
import type { LevelConfig } from "./gameTypes";
import natureBg from "../assets/images/nature-background.jpg";
import styles from "./WorldMap.module.css";

function LevelNode({ level }: { level: LevelConfig }) {
  const startLevel = useUiStore((s) => s.startLevel);
  const completed = usePlayerStore((s) => s.completedLevelIds.includes(level.id));
  const unlocked = usePlayerStore((s) => s.isLevelUnlocked(level.id));
  const sticker = stickers[level.stickerId];

  return (
    <button
      className={`${styles.node} ${completed ? styles.done : ""} ${
        !unlocked ? styles.locked : ""
      }`}
      disabled={!unlocked}
      onClick={() => startLevel(level.id)}
      aria-label={`${level.title}${completed ? ", completed" : unlocked ? "" : ", locked"}`}
    >
      <span className={styles.nodeIcon} aria-hidden>
        {completed ? sticker.emoji : unlocked ? "🔬" : "🔒"}
      </span>
      <span className={styles.nodeLabel}>
        {level.bonus ? "★ " : ""}
        {level.title}
      </span>
      {completed && <span className={styles.check} aria-hidden>✔</span>}
    </button>
  );
}

export function WorldMap() {
  const goHome = useUiStore((s) => s.goHome);
  const bonusUnlocked = usePlayerStore((s) => s.bonusUnlocked);
  const completedCount = usePlayerStore((s) => s.completedLevelIds.length);

  return (
    <div className={styles.map} style={{ backgroundImage: `url(${natureBg})` }}>
      <ScreenHeader title="Nature Trail" onBack={goHome} />
      <div className={styles.scroll}>
        {zoneOrder.map((zoneId) => {
          const zone = zones[zoneId];
          const zoneLevels = mainLevels.filter((l) => l.zone === zoneId);
          return (
            <section
              key={zoneId}
              className={styles.zone}
              style={{ background: zone.bg }}
            >
              <h2 className={styles.zoneTitle}>
                <span aria-hidden>{zone.emoji}</span> {zone.name}
              </h2>
              <div className={styles.nodes}>
                {zoneLevels.map((level) => (
                  <LevelNode key={level.id} level={level} />
                ))}
              </div>
            </section>
          );
        })}

        <section className={`${styles.zone} ${styles.bonusZone}`}>
          <h2 className={styles.zoneTitle}>
            <span aria-hidden>🎁</span> Bonus Experiments
          </h2>
          {bonusUnlocked ? (
            <div className={styles.nodes}>
              {bonusLevels.map((level) => (
                <LevelNode key={level.id} level={level} />
              ))}
            </div>
          ) : (
            <p className={styles.bonusHint}>
              Finish the Nature Trail ({completedCount}/{mainLevels.length}) to
              unlock bonus experiments! 🔒
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

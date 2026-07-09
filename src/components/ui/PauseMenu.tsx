import { useUiStore } from "../../store/useUiStore";
import { Button } from "./Button";
import menuBg from "../../assets/ui/menu-bg.svg";
import styles from "./PauseMenu.module.css";

export function PauseMenu() {
  const setPaused = useUiStore((s) => s.setPaused);
  const activeLevelId = useUiStore((s) => s.activeLevelId);
  const startLevel = useUiStore((s) => s.startLevel);
  const goToMap = useUiStore((s) => s.goToMap);
  const goHome = useUiStore((s) => s.goHome);

  return (
    <div className={styles.overlay} role="dialog" aria-label="Paused">
      <div className={styles.card} style={{ backgroundImage: `url(${menuBg})` }}>
        <h2 className={styles.title}>Paused</h2>
        <div className={styles.buttons}>
          <Button full onClick={() => setPaused(false)}>
            ▶ Resume
          </Button>
          <Button
            full
            variant="secondary"
            onClick={() => activeLevelId && startLevel(activeLevelId)}
          >
            🔁 Restart Level
          </Button>
          <Button full variant="secondary" onClick={goToMap}>
            🗺️ Nature Trail
          </Button>
          <Button full variant="secondary" onClick={goHome}>
            🏠 Home
          </Button>
        </div>
      </div>
    </div>
  );
}

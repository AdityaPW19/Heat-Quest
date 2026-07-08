import { useState } from "react";
import { Button } from "../components/ui/Button";
import { useUiStore } from "../store/useUiStore";
import { usePlayerStore } from "../store/usePlayerStore";
import { Onboarding } from "./Onboarding";
import { OpeningSequence } from "./OpeningSequence";
import topSunClouds from "../assets/images/top-sun-clouds.png";
import titleBillboard from "../assets/images/title-billboard.png";
import kidsOnTable from "../assets/images/kids-on-table-art.png";
import styles from "./HomeScreen.module.css";

// Module-level flag — survives component re-mounts within the same page session.
let openingHasPlayed = false;

export function HomeScreen() {
  const goToMap = useUiStore((s) => s.goToMap);
  const goToStickerBook = useUiStore((s) => s.goToStickerBook);
  const goToSettings = useUiStore((s) => s.goToSettings);
  const goToCredits = useUiStore((s) => s.goToCredits);
  const hasSeenOnboarding = usePlayerStore((s) => s.hasSeenOnboarding);
  const completed = usePlayerStore((s) => s.completedLevelIds.length);

  const [showOpening, setShowOpening] = useState(!openingHasPlayed);
  const [showOnboarding, setShowOnboarding] = useState(!hasSeenOnboarding);

  if (showOpening) {
    return (
      <OpeningSequence
        onDone={() => {
          openingHasPlayed = true;
          setShowOpening(false);
        }}
      />
    );
  }

  if (showOnboarding) {
    return <Onboarding onDone={() => setShowOnboarding(false)} />;
  }

  return (
    <div className={styles.home}>
      {/* Sky + clouds layer — top of screen */}
      <img
        src={topSunClouds}
        alt=""
        aria-hidden
        className={styles.topSunClouds}
      />

      {/* Billboard sign — sits behind the kids */}
      <img
        src={titleBillboard}
        alt="Heat Quest – Pema & Palden's Nature Lab"
        className={styles.billboard}
      />

      {/* Kids sitting at the table — above billboard */}
      <img
        src={kidsOnTable}
        alt=""
        aria-hidden
        className={styles.kids}
      />

      {/* Buttons — always on top */}
      <div className={styles.menu}>
        <Button full onClick={goToMap}>
          {completed > 0 ? "Continue" : "Play"}
        </Button>
        <Button full variant="secondary" onClick={goToStickerBook}>
          Sticker Book
        </Button>
        <Button full variant="secondary" onClick={goToSettings}>
          Settings
        </Button>
        <button className={styles.credits} onClick={goToCredits}>
          About &amp; Safety
        </button>
      </div>
    </div>
  );
}

import { IconButton } from "./IconButton";
import styles from "./ScreenHeader.module.css";

type Props = {
  title: string;
  onBack: () => void;
  right?: React.ReactNode;
};

export function ScreenHeader({ title, onBack, right }: Props) {
  return (
    <header className={styles.header}>
      <IconButton label="Back" onClick={onBack}>
        ←
      </IconButton>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.right}>{right}</div>
    </header>
  );
}

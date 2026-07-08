import type { ButtonHTMLAttributes, ReactNode } from "react";
import { playSound } from "../../services/audioManager";
import styles from "./IconButton.module.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  label: string;
};

export function IconButton({ children, label, onClick, className = "", ...rest }: Props) {
  return (
    <button
      {...rest}
      aria-label={label}
      title={label}
      className={`${styles.iconBtn} ${className}`}
      onClick={(e) => {
        playSound("tap");
        onClick?.(e);
      }}
    >
      <span aria-hidden>{children}</span>
    </button>
  );
}

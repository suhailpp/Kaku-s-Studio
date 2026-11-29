import { Info } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import styles from './InfoNote.module.css';

type Props = { children: ReactNode; tone?: 'light' | 'dark'; className?: string };

/** Phosphor Info (fill, 26px) + text. Light = on coral (white), dark = on paper (blue icon, black text). */
export function InfoNote({ children, tone = 'dark', className }: Props) {
  return (
    <p className={`${styles.note} ${styles[tone]} ${className ?? ''}`}>
      <Info size={26} weight="fill" className={styles.icon} aria-hidden />
      <span>{children}</span>
    </p>
  );
}

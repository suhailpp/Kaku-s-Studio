import type { ReactNode } from 'react';
import { BackLink } from '../BackLink/BackLink';
import styles from './PageHeader.module.css';

/** Back link (left) + centred wordmark. Figma: y 99, 64px tall, aligned to the 1466 content column. */
export function PageHeader({ back, children }: { back: { to: string; label: string }; children: ReactNode }) {
  return (
    <header className={styles.header}>
      <div className={styles.back}>
        <BackLink to={back.to} label={back.label} />
      </div>
      <div className={styles.title}>{children}</div>
    </header>
  );
}

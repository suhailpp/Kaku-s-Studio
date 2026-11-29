import { ArrowBendUpLeft } from '@phosphor-icons/react';
import { Link } from 'react-router';
import styles from './BackLink.module.css';

/** White 64px circle with ArrowBendUpLeft + lowercase label (Figma 12:70018). */
export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className={styles.link} aria-label={label}>
      <span className={styles.circle}>
        <ArrowBendUpLeft size={19} aria-hidden />
      </span>
      <span className={styles.label}>{label}</span>
    </Link>
  );
}

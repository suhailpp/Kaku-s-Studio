import { Link } from 'react-router';
import { motion } from 'motion/react';
import styles from './Tabs.module.css';

type Item = { id: string; label: string; to?: string };
type Props = {
  items: Item[];
  active: string;
  /** Unique per tab bar so indicators don't jump between bars. */
  name: string;
  onSelect?: (id: string) => void;
  size?: 'md' | 'sm';
  label: string;
};

/** Pill tabs with a sliding indicator. Used for category switching and calligraphy styles. */
export function Tabs({ items, active, name, onSelect, size = 'md', label }: Props) {
  return (
    <nav className={`${styles.tabs} ${styles[size]}`} aria-label={label}>
      {items.map((item) => {
        const isActive = item.id === active;
        const inner = (
          <>
            {isActive && (
              <motion.span
                layoutId={`tab-${name}`}
                className={styles.indicator}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className={styles.text}>{item.label}</span>
          </>
        );
        return item.to ? (
          <Link key={item.id} to={item.to} className={styles.tab} data-active={isActive || undefined} aria-current={isActive ? 'page' : undefined}>
            {inner}
          </Link>
        ) : (
          <button key={item.id} type="button" className={styles.tab} data-active={isActive || undefined} aria-pressed={isActive} onClick={() => onSelect?.(item.id)}>
            {inner}
          </button>
        );
      })}
    </nav>
  );
}

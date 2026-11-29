import { motion } from 'motion/react';
import styles from './SizePicker.module.css';

/** Round size buttons. Selected = red ring with a small gap (Figma 12:70691). */
export function SizePicker({ sizes, value, onChange }: { sizes: string[]; value?: string; onChange: (s: string) => void }) {
  const wide = sizes.some((s) => s.length > 3);
  return (
    <fieldset className={styles.group}>
      <legend className="sr-only">Size</legend>
      <div className={styles.row}>
        {sizes.map((s) => {
          const selected = s === value;
          return (
            <motion.label key={s} layout className={`${styles.size} ${wide ? styles.wide : ''}`} data-selected={selected || undefined}>
              <input type="radio" name="size" value={s} checked={selected} onChange={() => onChange(s)} className="sr-only" />
              {selected && <motion.span layoutId="size-ring" className={styles.ring} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className={styles.circle}>{s}</span>
            </motion.label>
          );
        })}
      </div>
    </fieldset>
  );
}

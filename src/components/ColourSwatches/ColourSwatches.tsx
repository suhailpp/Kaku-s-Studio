import { motion } from 'motion/react';
import type { Colour } from '../../data/types';
import styles from './ColourSwatches.module.css';

/** Colour circles; the colour name shows on hover (title). The selection ring glides between swatches. */
export function ColourSwatches({ colours, value, onChange }: { colours: Colour[]; value?: string; onChange: (name: string) => void }) {
  return (
    <fieldset className={styles.group}>
      <legend className="sr-only">Colour{value ? `: ${value}` : ''}</legend>
      <div className={styles.row}>
        {colours.map((c) => {
          const selected = c.name === value;
          return (
            <label key={c.name} className={styles.swatch} title={c.name}>
              <input type="radio" name="colour" value={c.name} checked={selected} onChange={() => onChange(c.name)} className="sr-only" />
              {selected && <motion.span layoutId="colour-ring" className={styles.ring} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className={styles.dot} style={{ background: c.hex }} />
              <span className="sr-only">{c.name}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

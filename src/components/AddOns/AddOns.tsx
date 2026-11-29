import { Check } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import type { AddOn } from '../../data/types';
import { formatPrice } from '../../lib/price';
import styles from './AddOns.module.css';

type Props = {
  title: string;
  addOns: AddOn[];
  selected: string[];
  onToggle: (id: string) => void;
  surcharge?: { label: string; price: number; active: boolean };
};

/** Figma "Shared Table" (12:70703): tinted panel, header label, white card of priced checkboxes, divider, size surcharge row. */
export function AddOns({ title, addOns, selected, onToggle, surcharge }: Props) {
  return (
    <fieldset className={styles.panel}>
      <legend className={styles.title}>{title}</legend>
      <div className={styles.card}>
        {addOns.map((a) => {
          const checked = selected.includes(a.id);
          return (
            <label key={a.id} className={styles.row}>
              <span className={styles.left}>
                <input type="checkbox" checked={checked} onChange={() => onToggle(a.id)} className="sr-only" />
                <span className={styles.box} data-checked={checked || undefined}>
                  <AnimatePresence>
                    {checked && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 26 }}>
                        <Check size={12} weight="bold" aria-hidden />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className={styles.label}>{a.label}</span>
              </span>
              <span className={styles.price}>{formatPrice(a.price)}</span>
            </label>
          );
        })}
        {surcharge && (
          <>
            {addOns.length > 0 && <hr className={styles.divider} />}
            <div className={styles.row} data-muted={!surcharge.active || undefined}>
              <span className={styles.label}>{surcharge.label}</span>
              <span className={styles.price}>+{formatPrice(surcharge.price)}</span>
            </div>
          </>
        )}
      </div>
    </fieldset>
  );
}

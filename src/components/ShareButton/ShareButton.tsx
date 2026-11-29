import { useState } from 'react';
import { ShareNetwork } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { shareLink } from '../../lib/share';
import styles from './ShareButton.module.css';

/** Native share sheet on phones; copies the link elsewhere and confirms with a small toast. */
export function ShareButton({ title, url, label, copiedLabel }: { title: string; url: string; label: string; copiedLabel: string }) {
  const [toast, setToast] = useState(false);
  return (
    <span className={styles.wrap}>
      <button
        type="button"
        className={styles.button}
        aria-label={label}
        onClick={async () => {
          const result = await shareLink({ title, url });
          if (result === 'copied') {
            setToast(true);
            setTimeout(() => setToast(false), 1800);
          }
        }}
      >
        <ShareNetwork size={22} aria-hidden />
      </button>
      <AnimatePresence>
        {toast && (
          <motion.span
            className={styles.toast}
            role="status"
            initial={{ opacity: 0, y: 6, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 6, filter: 'blur(6px)' }}
          >
            {copiedLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

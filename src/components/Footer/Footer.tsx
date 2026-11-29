import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { site } from '../../config/site';
import { whatsappUrl } from '../../lib/whatsapp';
import styles from './Footer.module.css';

/** Figma 12:68660: KAKU · Contact / Shipping on white, red rule along the bottom. */
export function Footer() {
  const [showShipping, setShowShipping] = useState(false);
  return (
    <footer className={styles.footer}>
      <p className={styles.logo}>Kaku</p>
      <nav className={styles.links}>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          {site.footer.contact}
        </a>
        <button type="button" onClick={() => setShowShipping((v) => !v)} aria-expanded={showShipping}>
          {site.footer.shipping}
        </button>
        <AnimatePresence>
          {showShipping && (
            <motion.p
              className={styles.popover}
              role="status"
              initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
            >
              {site.footer.shippingNote}
            </motion.p>
          )}
        </AnimatePresence>
      </nav>
    </footer>
  );
}

import { Route, Routes, useLocation, Navigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Banner } from '../Banner/Banner';
import { Footer } from '../Footer/Footer';
import { Home } from '../../pages/Home/Home';
import { Studio } from '../../pages/Studio/Studio';
import { Details } from '../../pages/Details/Details';
import styles from './Layout.module.css';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Banner stays put. Pages change in sequence, never overlapping:
 * the old page blurs away, the window returns to the top, then the new page comes into focus.
 */
export function Layout() {
  const location = useLocation();

  return (
    <div className={styles.shell}>
      <Banner />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })}>
        <motion.main
          key={location.pathname}
          className={styles.page}
          initial={{ opacity: 0, filter: 'blur(12px)' }}
          animate={{
            opacity: 1,
            filter: 'blur(0px)',
            transition: { opacity: { duration: 0.7, ease: 'easeOut' }, filter: { duration: 0.9, ease } },
          }}
          exit={{ opacity: 0, filter: 'blur(12px)', transition: { duration: 0.42, ease: [0.4, 0, 1, 1] } }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/:category" element={<Studio />} />
            <Route path="/:category/:slug" element={<Details />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

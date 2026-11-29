import { useRef } from 'react';
import { motion } from 'motion/react';
import { HeroScene } from '../../components/HeroScene/HeroScene';
import { Wordmark } from '../../components/Wordmark/Wordmark';
import { Polaroid } from '../../components/Polaroid/Polaroid';
import { InfoNote } from '../../components/InfoNote/InfoNote';
import { WhatsAppButton } from '../../components/WhatsAppButton/WhatsAppButton';
import { Showcase } from '../../components/Showcase/Showcase';
import { Marquee } from '../../components/Marquee/Marquee';
import { categories } from '../../data/categories';
import type { CategoryId } from '../../data/types';
import { site } from '../../config/site';
import { whatsappUrl } from '../../lib/whatsapp';
import { useFinePointer } from '../../hooks/useFinePointer';
import styles from './Home.module.css';

/** Tilt per polaroid, from Figma. Positions live in Home.module.css. */
const TILT: Record<CategoryId, number> = { burqa: -4.22, calligraphy: 1.9, bouquet: 2.78 };

export function Home() {
  const hero = useRef<HTMLElement>(null);
  const fine = useFinePointer();

  return (
    <div className={styles.page}>
      <section ref={hero} className={styles.hero}>
        {/* Desktop: sun and wordmark sit at their Figma positions. Phones: one block, wordmark centred inside the sun. */}
        <div className={styles.sunBlock}>
          <HeroScene className={styles.scene} />
          <div className={styles.wordmark}>
            <Wordmark variant="home" />
          </div>
        </div>

        <div className={styles.collage}>
        {categories.map((c, i) => (
          <Polaroid
            key={c.id}
            to={`/${c.id}`}
            image={c.polaroid.image}
            format={c.polaroid.format}
            label={c.label}
            rotate={TILT[c.id]}
            draggable={fine}
            dragBounds={hero}
            delay={0.5 + i * 0.15}
            className={`${styles.polaroid} ${styles[c.id]}`}
          />
        ))}
        </div>

        <motion.div
          className={styles.notes}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <InfoNote tone="light" className={styles.lead}>
            {site.home.leadTime}
          </InfoNote>
          <p className={styles.orders}>
            <span>{site.home.ordersOn}</span>
            <WhatsAppButton label="WhatsApp" href={whatsappUrl()} />
          </p>
        </motion.div>
      </section>

      {/* Phones: the lead-time note opens the second screen instead of crowding the first. */}
      <InfoNote tone="dark" className={styles.leadSecond}>
        {site.home.leadTime}
      </InfoNote>
      <Showcase />
      <Marquee text={site.home.marquee} />
      <div className={styles.spacer} />
    </div>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Media as MediaItem } from '../../data/types';
import { Media } from '../Media/Media';
import styles from './Gallery.module.css';

/**
 * Desktop: vertical thumbs (102×150, selected = 2px red ring) beside a 632×865 main view (Figma 12:70677/12:70678).
 * Mobile: swipe the main view; dots show position.
 */
export function Gallery({ media, name }: { media: MediaItem[]; name: string }) {
  const [index, setIndex] = useState(0);
  const go = (i: number) => setIndex((i + media.length) % media.length);
  const current = media[index];

  return (
    <div className={styles.gallery}>
      {media.length > 1 && (
        <div className={styles.thumbs} role="tablist" aria-label={`${name} photos`}>
          {media.map((m, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1}`}
              className={styles.thumb}
              onClick={() => setIndex(i)}
            >
              {i === index && <motion.span layoutId="thumb-ring" className={styles.ring} />}
              <img src={m.type === 'video' ? m.poster : m.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <motion.div
        className={styles.main}
        drag={media.length > 1 ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.25}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(index + 1);
          else if (info.offset.x > 60) go(index - 1);
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={index}
            className={styles.slide}
            initial={{ opacity: 0, filter: 'blur(14px)', scale: 1.03 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            exit={{ opacity: 0, filter: 'blur(14px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Media item={current} className={styles.mediaEl} eager />
          </motion.div>
        </AnimatePresence>
        {media.length > 1 && (
          <div className={styles.dots} aria-hidden>
            {media.map((_, i) => (
              <span key={i} data-active={i === index || undefined} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

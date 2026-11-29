import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { CaretLeft, CaretRight, Play } from '@phosphor-icons/react';
import type { Product } from '../../data/types';
import { Media } from '../Media/Media';
import { formatPrice } from '../../lib/price';
import styles from './ProductCard.module.css';

type Props = {
  product: Product;
  index?: number;
  /** Fade/blur in when scrolled into view. Off when a parent animates the card itself. */
  reveal?: boolean;
};

/**
 * Product tile used everywhere (studio list, home showcase).
 * Left/right chevrons appear on hover and flip through the product's photos/videos in place;
 * clicking anywhere else on the card opens the details page.
 */
export function ProductCard({ product, index = 0, reveal = true }: Props) {
  const [i, setI] = useState(0);
  const media = product.media;
  const current = media[i];
  const many = media.length > 1;
  const hasVideo = media.some((m) => m.type === 'video');
  const href = `/${product.category}/${product.slug}`;

  const animation = reveal
    ? {
        initial: { opacity: 0, y: 50, filter: 'blur(10px)' },
        whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 1, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <motion.article className={styles.card} {...animation}>
      <div className={styles.media}>
        <Link to={href} className={styles.mediaLink} aria-label={product.name} tabIndex={-1}>
          <AnimatePresence initial={false}>
            <motion.span
              key={i}
              className={styles.slide}
              initial={{ opacity: 0, filter: 'blur(12px)', scale: 1.03 }}
              animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
              exit={{ opacity: 0, filter: 'blur(12px)' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Media item={current} className={styles.mediaEl} />
            </motion.span>
          </AnimatePresence>
        </Link>
        {hasVideo && (
          <span className={styles.videoTag}>
            <Play size={11} weight="fill" aria-hidden /> Video
          </span>
        )}
        {many && (
          <>
            <button
              type="button"
              className={`${styles.caret} ${styles.prev}`}
              aria-label={`Previous photo of ${product.name}`}
              onClick={() => setI((n) => (n - 1 + media.length) % media.length)}
            >
              <CaretLeft size={18} aria-hidden />
            </button>
            <button
              type="button"
              className={`${styles.caret} ${styles.next}`}
              aria-label={`Next photo of ${product.name}`}
              onClick={() => setI((n) => (n + 1) % media.length)}
            >
              <CaretRight size={18} aria-hidden />
            </button>
            <span className={styles.dots} aria-hidden>
              {media.map((_, n) => (
                <span key={n} data-active={n === i || undefined} />
              ))}
            </span>
          </>
        )}
      </div>
      <Link to={href} className={styles.meta}>
        <span className={styles.name}>{product.name}</span>
        <span className={styles.price}>{formatPrice(product.price)}</span>
      </Link>
    </motion.article>
  );
}

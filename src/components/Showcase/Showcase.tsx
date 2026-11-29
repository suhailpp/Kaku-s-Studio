import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import bg from '../../assets/images/showcase-bg.webp';
import { categories } from '../../data/categories';
import { getProducts } from '../../data/products';
import type { Product } from '../../data/types';
import { Media } from '../Media/Media';
import styles from './Showcase.module.css';

const INTERVAL = 4800; // ms each product stays before the next one blurs in

/** Picks a random product from the list, never the same one twice in a row. */
function useRotatingProduct(products: Product[], offset: number, paused: boolean) {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * products.length));
  useEffect(() => {
    if (paused || products.length < 2) return;
    let interval: ReturnType<typeof setInterval>;
    // Stagger the slots so they don't all change at once.
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setIndex((i) => {
          let next = i;
          while (next === i) next = Math.floor(Math.random() * products.length);
          return next;
        });
      }, INTERVAL);
    }, offset);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [products, offset, paused]);
  return products[index];
}

function Slot({ products, offset, delay }: { products: Product[]; offset: number; delay: number }) {
  const [hovered, setHovered] = useState(false);
  const product = useRotatingProduct(products, offset, hovered);
  return (
    <motion.div
      className={styles.slot}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={product.code}
          className={styles.frame}
          initial={{ opacity: 0, filter: 'blur(14px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(14px)' }}
          transition={{ duration: 1.1, ease: [0.45, 0, 0.2, 1] }}
        >
          <Link to={`/${product.category}/${product.slug}`} className={styles.photo} aria-label={product.name}>
            <Media item={product.media[0]} className={styles.media} />
          </Link>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

/** Home section 2: just photos. One slot per category, each quietly rotating through that category's catalogue. */
export function Showcase() {
  const order = ['bouquet', 'burqa', 'calligraphy'] as const; // Figma order
  return (
    <section className={styles.showcase} aria-label="From the studio">
      <div className={styles.bg} style={{ backgroundImage: `url(${bg})` }} />
      <div className={styles.row}>
        {order.map((id, n) => (
          <Slot key={id} products={getProducts(id)} offset={n * 1600} delay={n * 0.12} />
        ))}
      </div>
      <span className="sr-only">{categories.map((c) => c.label).join(', ')}</span>
    </section>
  );
}

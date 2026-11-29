import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Navigate, useParams } from 'react-router';
import { motion } from 'motion/react';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { Wordmark } from '../../components/Wordmark/Wordmark';
import { Tabs } from '../../components/Tabs/Tabs';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { categories, getCategory, isCategoryId } from '../../data/categories';
import { getProducts } from '../../data/products';
import { site } from '../../config/site';
import { useColumns } from '../../hooks/useColumns';
import styles from './Studio.module.css';

export function Studio() {
  const { category: id } = useParams();
  const columns = useColumns();
  const category = getCategory(id);
  const products = isCategoryId(id) ? getProducts(id) : [];

  // Asymmetric layout: deal products into columns left→right, each column starts at its own offset.
  const cols = useMemo(() => {
    const out: (typeof products)[] = Array.from({ length: columns }, () => []);
    products.forEach((p, i) => out[i % columns].push(p));
    return out;
  }, [products, columns]);

  if (!category) return <Navigate to="/" replace />;

  return (
    <div className={styles.page}>
      <PageHeader back={{ to: '/', label: site.backHome }}>
        <Wordmark variant="studio" word={category.studioWord} />
      </PageHeader>


      <div className={styles.grid} data-columns={columns}>
        {cols.map((col, c) => (
          <div className={styles.column} key={c}>
            {col.map((p, i) => (
              <ProductCard key={p.code} product={p} index={i * columns + c} />
            ))}
          </div>
        ))}
      </div>
      {products.length === 0 && <p className={styles.empty}>New pieces coming soon.</p>}

      {/* Category switcher floats at the bottom; portalled so `fixed` isn't trapped by the page transition. */}
      {createPortal(
        <motion.div
          className={styles.floater}
          initial={{ opacity: 0, y: 40, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 24, x: '-50%', transition: { duration: 0.3 } }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tabs
            name="category"
            label="Categories"
            active={category.id}
            items={categories.map((c) => ({ id: c.id, label: c.label, to: `/${c.id}` }))}
          />
        </motion.div>,
        document.body,
      )}
    </div>
  );
}

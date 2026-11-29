import { useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { Navigate, useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { Wordmark } from '../../components/Wordmark/Wordmark';
import { Gallery } from '../../components/Gallery/Gallery';
import { ColourSwatches } from '../../components/ColourSwatches/ColourSwatches';
import { SizePicker } from '../../components/SizePicker/SizePicker';
import { AddOns } from '../../components/AddOns/AddOns';
import { NoteField } from '../../components/NoteField/NoteField';
import { InfoNote } from '../../components/InfoNote/InfoNote';
import { ShareButton } from '../../components/ShareButton/ShareButton';
import { WhatsAppButton } from '../../components/WhatsAppButton/WhatsAppButton';
import { getCategory, isCategoryId } from '../../data/categories';
import { getProduct } from '../../data/products';
import { site } from '../../config/site';
import { formatPrice, surchargeApplies, totalPrice } from '../../lib/price';
import { buildOrderMessage, whatsappUrl } from '../../lib/whatsapp';
import { useMedia } from '../../hooks/useMedia';
import styles from './Details.module.css';

const enter = (i: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 1, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
});

export function Details() {
  const { category: catId, slug } = useParams();
  const category = getCategory(catId);
  const product = isCategoryId(catId) ? getProduct(catId, slug) : undefined;

  const [colour, setColour] = useState<string>();
  const [size, setSize] = useState<string>();
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [missing, setMissing] = useState<string[]>([]);
  // On phones the order bar is fixed to the bottom; portal it out of the animated (filtered) page so `fixed` works.
  const mobile = useMedia('(max-width: 767px)');

  if (!category || !product) return <Navigate to={category ? `/${category.id}` : '/'} replace />;

  const total = totalPrice(product, size, addOnIds);
  const link = `${window.location.origin}${import.meta.env.BASE_URL}${product.category}/${product.slug}`;
  const message = buildOrderMessage(product, category, { colour, size, addOnIds, note }, link);

  const toggle = (id: string) => setAddOnIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const onOrder = (e: MouseEvent<HTMLAnchorElement>) => {
    const need = [
      product.colours?.length && !colour ? 'colour' : null,
      product.sizes?.length && !size ? 'size' : null,
    ].filter(Boolean) as string[];
    if (need.length) {
      e.preventDefault();
      setMissing(need);
      document.getElementById(`pick-${need[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const clear = (field: string) => setMissing((m) => m.filter((x) => x !== field));

  const orderBar = (
    <div className={styles.orderBar}>
      <div className={styles.totalBlock}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={total}
            className={styles.total}
            initial={{ opacity: 0, filter: 'blur(8px)', y: 8 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(8px)', y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {formatPrice(total)}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className={styles.actions}>
        <WhatsAppButton label={site.details.orderButton} href={whatsappUrl(message)} onClick={onOrder} />
      </div>
    </div>
  );

  return (
    <div className={styles.page}>
      <PageHeader back={{ to: `/${category.id}`, label: category.backLabel }}>
        <Wordmark variant="details" />
      </PageHeader>

      <div className={styles.layout}>
        <motion.div className={styles.gallery} {...enter(0)}>
          <Gallery media={product.media} name={product.name} />
        </motion.div>

        <div className={styles.info}>
          <div className={styles.stack}>
            <motion.div {...enter(1)}>
              {product.group && <p className={styles.group}>{category.groupLabel ?? ''} · {product.group}</p>}
              <div className={styles.titleRow}>
                <div>
                  <h2 className={styles.name}>{product.name}</h2>
                  <p className={styles.code}>{product.code}</p>
                </div>
                <ShareButton title={`${product.name} · ${site.name}`} url={link} label={site.details.share} copiedLabel={site.details.copied} />
              </div>
              {product.description && <p className={styles.description}>{product.description}</p>}
            </motion.div>

            {product.colours && (
              <motion.div id="pick-colour" {...enter(2)} className={missing.includes('colour') ? styles.attention : undefined}>
                <ColourSwatches colours={product.colours} value={colour} onChange={(c) => { setColour(c); clear('colour'); }} />
              </motion.div>
            )}

            {product.sizes && (
              <motion.div id="pick-size" {...enter(3)} className={missing.includes('size') ? styles.attention : undefined}>
                <SizePicker sizes={product.sizes} value={size} onChange={(s) => { setSize(s); clear('size'); }} />
              </motion.div>
            )}

            {(product.addOns?.length || product.sizeSurcharge) && (
              <motion.div {...enter(4)}>
                <AddOns
                  title={site.details.addOnsTitle}
                  addOns={product.addOns ?? []}
                  selected={addOnIds}
                  onToggle={toggle}
                  surcharge={
                    product.sizeSurcharge && {
                      label: product.sizeSurcharge.label,
                      price: product.sizeSurcharge.price,
                      active: surchargeApplies(product, size),
                    }
                  }
                />
              </motion.div>
            )}

            {product.customisable !== false && (
              <motion.div {...enter(5)}>
                <NoteField label={site.details.noteLabel} placeholder={site.details.notePlaceholder} value={note} onChange={setNote} />
              </motion.div>
            )}

            <motion.div {...enter(6)}>
              <InfoNote>{site.details.shipping}</InfoNote>
            </motion.div>
          </div>

          <AnimatePresence>
            {missing.length > 0 && (
              <motion.p
                className={styles.missing}
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                Pick a {missing.join(' and ')} first, so we get it right.
              </motion.p>
            )}
          </AnimatePresence>
          {mobile ? createPortal(orderBar, document.body) : <motion.div {...enter(7)}>{orderBar}</motion.div>}
        </div>
      </div>
    </div>
  );
}

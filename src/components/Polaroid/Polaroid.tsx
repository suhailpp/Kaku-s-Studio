import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import type { PolaroidFormat } from '../../data/types';
import styles from './Polaroid.module.css';

const MotionLink = motion.create(Link);

/** The drop-in intro plays once per visit, not on every return to Home (or dev re-render). */
let introPlayed = false;
const markIntroPlayed = () => setTimeout(() => (introPlayed = true), 2500);

/**
 * Frame / picture / label geometry per Figma format, in Figma px (unrotated).
 * portrait = "Polaroid 600", square = "Polaroid Image/Spectra", wide = "Fujifilm Instax Wide".
 */
export const POLAROID_FORMATS: Record<
  PolaroidFormat,
  { w: number; h: number; pic: [number, number, number, number]; labelY: number; fit: string; mode: 'cover' | 'fill' }
> = {
  portrait: { w: 474.585, h: 579.581, pic: [25.2, 33.6, 422.086, 424.186], labelY: 495.6, fit: 'center', mode: 'cover' },
  square: { w: 541.48, h: 531.186, pic: [32.9, 41.2, 475.597, 378.83], labelY: 453.9, fit: 'center', mode: 'cover' },
  wide: { w: 344.486, h: 275.337, pic: [13.8, 22.6, 316.826, 198.645], labelY: 246.4, fit: 'bottom', mode: 'fill' } // Figma fills (stretches) the whole photo,
};

type Props = {
  to: string;
  image: string;
  label: string;
  format: PolaroidFormat;
  rotate: number;
  /** Enables free dragging (desktop). A drag never counts as a click. */
  draggable?: boolean;
  dragBounds?: RefObject<HTMLElement | null>;
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

export function Polaroid({ to, image, label, format, rotate, draggable, dragBounds, delay = 0, className, style }: Props) {
  const reduce = useReducedMotion();
  const dragged = useRef(false);
  const [playIntro] = useState(() => !introPlayed && !reduce);
  useEffect(() => {
    if (playIntro) {
      const t = markIntroPlayed();
      return () => clearTimeout(t);
    }
  }, [playIntro]);
  const f = POLAROID_FORMATS[format];
  const [px, py, pw, ph] = f.pic;
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  return (
    <MotionLink
      to={to}
      className={`${styles.polaroid} ${className ?? ''}`}
      style={{ ...style, aspectRatio: `${f.w} / ${f.h}` }}
      initial={playIntro ? { opacity: 0, y: 60, rotate: rotate * 2.5, scale: 0.94 } : false}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { scale: 1.025, rotate: rotate * 0.5, transition: { duration: 0.4 } }}
      whileTap={{ scale: 0.98 }}
      drag={draggable}
      dragConstraints={dragBounds}
      dragElastic={0.18}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
      whileDrag={{ scale: 1.05, rotate: rotate * -1.5, zIndex: 20, cursor: 'grabbing' }}
      onPointerDown={() => (dragged.current = false)}
      onDragStart={() => (dragged.current = true)}
      onClick={(e) => {
        if (dragged.current) e.preventDefault();
      }}
      draggable={false}
      data-draggable={draggable || undefined}
    >
      <span
        className={styles.picture}
        style={{ left: pct(px, f.w), top: pct(py, f.h), width: pct(pw, f.w), height: pct(ph, f.h) }}
      >
        <img src={image} alt="" draggable={false} style={{ objectPosition: f.fit, objectFit: f.mode }} loading="eager" />
      </span>
      <span className={styles.label} style={{ top: pct(f.labelY, f.h), fontSize: `max(13px, calc(24 / ${f.w} * 100cqw))` }}>
        {label}
      </span>
    </MotionLink>
  );
}

import { motion, useReducedMotion } from 'motion/react';
import type { CSSProperties } from 'react';

type Props = {
  text: string;
  className?: string;
  style?: CSSProperties;
  /** Seconds before the first letter starts. */
  delay?: number;
  stagger?: number;
};

/**
 * Letters resolve from a soft blur into sharp type, one after another.
 * Used for every wordmark change, so text never just "swaps".
 */
export function BlurText({ text, className, style, delay = 0, stagger = 0.035 }: Props) {
  const reduce = useReducedMotion();
  const letters = Array.from(text);
  return (
    <span className={className} style={style} aria-label={text} role="text">
      {letters.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          aria-hidden
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
          initial={reduce ? false : { opacity: 0, filter: 'blur(12px)', y: '0.12em', scale: 1.08 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, filter: 'blur(12px)', y: '-0.1em', transition: { duration: 0.3 } }}
          transition={{ duration: 0.6, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

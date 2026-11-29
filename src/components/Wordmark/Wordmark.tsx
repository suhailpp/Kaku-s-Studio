import { motion } from 'motion/react';
import { BlurText } from '../BlurText/BlurText';
import styles from './Wordmark.module.css';

type Props =
  | { variant: 'home' }
  | { variant: 'studio'; word: string }
  | { variant: 'details' };

const ease = [0.22, 1, 0.36, 1] as const;
const slide = (from: { x?: number; y?: number }, delay: number) => ({
  initial: { opacity: 0, ...from },
  animate: { opacity: 1, x: 0, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

/**
 * The signature wordmark. Each page's version enters from the direction it "moved":
 *   home    KAKU'S / Studio
 *   studio  BURQAS Studio     "Studio" rises into place; the category word resolves in
 *   details Studio DETAILS    "Studio" slides in leftwards; DETAILS slides in rightwards and resolves
 */
export function Wordmark(props: Props) {
  if (props.variant === 'home') {
    return (
      <h1 className={styles.home}>
        <BlurText text="Kaku’s" className={styles.homeWord} delay={0.35} stagger={0.06} />
        <span className={styles.homeStudio}>
          <BlurText text="Studio" delay={0.75} />
        </span>
      </h1>
    );
  }

  if (props.variant === 'details') {
    return (
      <h1 className={styles.row}>
        <motion.span className={styles.script} {...slide({ x: 36 }, 0.1)}>
          Studio
        </motion.span>
        <motion.span className={styles.word} {...slide({ x: -36 }, 0.15)}>
          <BlurText text="Details" delay={0.2} />
        </motion.span>
      </h1>
    );
  }

  return (
    <h1 className={styles.row}>
      <span className={styles.word}>
        <BlurText key={props.word} text={props.word} delay={0.15} />
      </span>
      <motion.span className={styles.script} {...slide({ y: 26 }, 0.1)}>
        Studio
      </motion.span>
    </h1>
  );
}

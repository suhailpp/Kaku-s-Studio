import { motion, useReducedMotion } from 'motion/react';
import banner from '../../assets/svg/banner.svg';
import styles from './Banner.module.css';

/** Patterned border along the top of every page (Figma "Purple Banner Border", shown from y = −110). */
export function Banner() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={styles.banner}
      aria-hidden
      initial={reduce ? false : { y: '-100%' }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <img src={banner} alt="" className={styles.img} width={1979} height={202} />
    </motion.div>
  );
}

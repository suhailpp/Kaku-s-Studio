import { motion, useReducedMotion } from 'motion/react';
import styles from './HeroScene.module.css';

/**
 * The hero sun and its seven bricks, using the exact Figma geometry from "Union" (12:67972):
 * sun = half-disc r=434 centred at (951, 834) with its base at y=863; bricks 113×76 at y=874, every 124px from x=522.5.
 * In Figma the sun is a hole in a 40%-opacity veil; here it is drawn as its own shape so it can move.
 * The coral page colour (#E98E6E) is the veil over the sun colour, as rendered.
 */
const BRICKS = Array.from({ length: 7 }, (_, i) => 522.5 + i * 124);

export function HeroScene({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg className={`${styles.scene} ${className ?? ''}`} viewBox="505 380 892 590" aria-hidden>
      <defs>
        <filter id="hero-soft" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id="hero-horizon">
          <rect x="505" y="300" width="892" height="563" />
        </clipPath>
      </defs>
      <g filter="url(#hero-soft)" fill="var(--sun)">
        <g clipPath="url(#hero-horizon)">
          <motion.path
            d="M951 400C711.308 400 517 594.308 517 834V863H1385V834C1385 594.308 1190.69 400 951 400Z"
            initial={reduce ? false : { y: 420 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={reduce ? undefined : styles.sun}
          />
        </g>
        {BRICKS.map((x, i) => (
          <motion.rect
            key={x}
            x={x}
            y={874}
            width={113}
            height={76}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={reduce ? undefined : styles.brick}
            style={{ animationDelay: `${2 + i * 0.35}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

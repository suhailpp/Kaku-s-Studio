import star from '../../assets/svg/star.svg';
import styles from './Marquee.module.css';

/** Infinite script ticker (Figma 12:68669): text · star · text, 64px gaps. */
export function Marquee({ text }: { text: string }) {
  const unit = (
    <>
      <span className={styles.text}>{text}</span>
      <img src={star} alt="" width={28} height={28} className={styles.star} />
    </>
  );
  return (
    <div className={styles.marquee}>
      <p className="sr-only">{text}</p>
      <div className={styles.track} aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div className={styles.group} key={i}>
            {unit}
          </div>
        ))}
      </div>
    </div>
  );
}

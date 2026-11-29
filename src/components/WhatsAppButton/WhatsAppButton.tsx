import { WhatsAppIcon } from '../WhatsAppIcon/WhatsAppIcon';
import type { MouseEventHandler } from 'react';
import styles from './WhatsAppButton.module.css';

type Props = {
  label: string;
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
};

/** Green pill (Figma ButtonPrimary, 48px high, 12/16 padding, 32px filled WhatsApp logo). */
export function WhatsAppButton({ label, href, onClick, className }: Props) {
  return (
    <a
      className={`${styles.button} ${className ?? ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      <WhatsAppIcon size={32} />
      <span>{label}</span>
    </a>
  );
}

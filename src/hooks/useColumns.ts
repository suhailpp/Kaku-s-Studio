import { useEffect, useState } from 'react';

const query = '(min-width: 1200px)';

/** 3 columns on desktop (as in Figma), 2 on tablet and phone. */
export function useColumns() {
  const get = () => (typeof window !== 'undefined' && window.matchMedia(query).matches ? 3 : 2);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setCols(get());
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return cols;
}

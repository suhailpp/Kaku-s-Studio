import { useEffect, useRef } from 'react';
import type { Media as MediaItem } from '../../data/types';

type Props = {
  item: MediaItem;
  className?: string;
  eager?: boolean;
};

/**
 * Image, or a muted inline looping video that only plays while on screen.
 * `muted` is set on the element directly: React doesn't reliably write the attribute, and iOS needs it to autoplay.
 */
export function Media({ item, className, eager }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [item]);

  if (item.type === 'video') {
    return (
      <video
        ref={ref}
        className={className}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={item.alt}
      />
    );
  }
  return (
    <img
      className={className}
      src={item.src}
      alt={item.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}

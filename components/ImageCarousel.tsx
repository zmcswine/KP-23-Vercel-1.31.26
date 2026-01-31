'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { TouchEvent } from 'react';

type Slide = { src: string; alt: string };

type Props = {
  images?: Slide[];
  autoPlayInterval?: number; // ms
};

const DEFAULT_IMAGES: Slide[] = [
  { src: '/images/kp-hero-1.png', alt: 'KP photo 1' },
  { src: '/images/kp-hero-2.png', alt: 'KP photo 2' },
  { src: '/images/kp-youtube-banner.png', alt: 'KP YouTube banner' },
];

export default function ImageCarousel({ images, autoPlayInterval = 4500 }: Props) {
  const slides = useMemo(
    () => (images && images.length ? images : DEFAULT_IMAGES),
    [images]
  );

  const [index, setIndex] = useState(0);
  const isHovering = useRef(false);

  // Swipe support
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  const count = slides.length;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => {
    if (!autoPlayInterval || autoPlayInterval <= 0) return;

    const t = setInterval(() => {
      if (!isHovering.current) next();
    }, autoPlayInterval);

    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlayInterval, count]);

  useEffect(() => {
    // Keep index in range if slides length changes
    setIndex((i) => (count ? i % count : 0));
  }, [count]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current == null) return;
    const x = e.touches[0]?.clientX ?? 0;
    touchDeltaX.current = x - touchStartX.current;
  };

  const onTouchEnd = () => {
    const dx = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;

    // swipe threshold
    if (dx > 40) prev();
    else if (dx < -40) next();
  };

  return (
    <div
      className="card"
      onMouseEnter={() => (isHovering.current = true)}
      onMouseLeave={() => (isHovering.current = false)}
      aria-label="Photo carousel"
    >
      <div className="carouselViewport" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
        <button
          type="button"
          className="carouselBtn left"
          aria-label="Previous image"
          onClick={prev}
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
          }}
        >
          ‹
        </button>

        <button
          type="button"
          className="carouselBtn right"
          aria-label="Next image"
          onClick={next}
          style={{
            position: 'absolute',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
          }}
        >
          ›
        </button>

        <div
          className="carouselTrack"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((img, idx) => (
            <div key={idx} className="carouselSlide">
              <div className="carouselImgWrap">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, 900px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carouselDots" aria-label="Carousel navigation dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`dot ${i === index ? 'dotActive' : ''}`}
            aria-label={`Go to image ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

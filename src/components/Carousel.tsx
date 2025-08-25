'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type CarouselProps = {
  images: string[];
  autoScroll?: boolean;
  interval?: number;
  transitionDuration?: number;
};

export default function Carousel({
  images,
  autoScroll = true,
  interval = 3000,
  transitionDuration = 700,
}: CarouselProps) {
  const extendedImages = useMemo(
    () => [images[images.length - 1], ...images, images[0]],
    [images]
  );

  const [current, setCurrent] = useState<number>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const rafRef = useRef<number | null>(null);
  const isPausedRef = useRef<boolean>(false);

  // Navigation handlers
  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(prev => prev + 1);
    setIsTransitioning(true);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(prev => prev - 1);
    setIsTransitioning(true);
  }, [isAnimating]);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent(index + 1); // offset because of extendedImages
      setIsTransitioning(true);
    },
    [isAnimating]
  );

  // Auto-scroll using requestAnimationFrame
  useEffect(() => {
    if (!autoScroll) return;

    let lastTime = performance.now();
    const step = (now: number) => {
      if (!isPausedRef.current && now - lastTime >= interval) {
        nextSlide();
        lastTime = now;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [autoScroll, interval, nextSlide]);

  // Handle seamless looping using transition end
  const handleTransitionEnd = () => {
    if (current === extendedImages.length - 1) {
      // fake last → snap to real first
      setIsTransitioning(false);
      setCurrent(1);
    } else if (current === 0) {
      // fake first → snap to real last
      setIsTransitioning(false);
      setCurrent(extendedImages.length - 2);
    }
    setIsAnimating(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide]);

  return (
    <div
      className="aspect-[2/1] overflow-hidden mx-auto relative rounded-md"
      role="region"
      aria-label="Image Carousel"
      onMouseEnter={() => (isPausedRef.current = true)}
      onMouseLeave={() => (isPausedRef.current = false)}
    >
      {/* Slides */}
      <div
        className={`flex ${
          isTransitioning ? 'transition-transform ease-in-out' : ''
        }`}
        style={{
          transform: `translateX(-${current * 100}%)`,
          transitionDuration: isTransitioning
            ? `${transitionDuration}ms`
            : '0ms',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            loading="lazy"
            className="w-full object-cover"
          />
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute flex justify-center items-center h-8 w-8 top-1/2 left-4 -translate-y-1/2 bg-gray-400/20  text-white rounded-full hover:bg-black cursor-pointer"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute flex justify-center items-center h-8 w-8 top-1/2 right-4 -translate-y-1/2 bg-gray-400/20 text-white rounded-full hover:bg-black cursor-pointer"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2 h-2 rounded-full cursor-pointer ${
              current === index + 1 ? 'bg-yellow-400' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

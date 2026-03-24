import { useEffect, useRef, useState } from 'react';

interface ParallaxConfig {
  speed?: number;
  offset?: number;
}

export function useParallaxScroll(config: ParallaxConfig = {}) {
  const { speed = 0.5, offset = 0 } = config;
  const [scrollY, setScrollY] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const newScrollY = window.scrollY;
      setScrollY(newScrollY);

      if (elementRef.current) {
        const translateY = newScrollY * speed + offset;
        elementRef.current.style.transform = `translateY(${translateY}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, offset]);

  return { elementRef, scrollY };
}

interface ScrollProgressConfig {
  triggerStart?: string | number;
  triggerEnd?: string | number;
}

export function useScrollProgress(config: ScrollProgressConfig = {}) {
  const { triggerStart = 0, triggerEnd = 0.5 } = config;
  const [progress, setProgress] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!elementRef.current) return;

      const rect = elementRef.current.getBoundingClientRect();
      const elementStart = window.innerHeight;
      const elementEnd = -elementRef.current.offsetHeight;

      const distance = elementStart - elementEnd;
      const scrolledAmount = elementStart - rect.top;
      const newProgress = Math.max(0, Math.min(1, scrolledAmount / distance));

      setProgress(newProgress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { elementRef, progress };
}

export function useMouseTracker() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mousePosition;
}

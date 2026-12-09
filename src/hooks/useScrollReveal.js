import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: isMobile ? 0.01 : (options.threshold ?? 0.12),
        rootMargin: isMobile ? '0px 0px 40px 0px' : (options.rootMargin ?? '0px 0px -40px 0px'),
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return [ref, isVisible];
}

import { useEffect, useRef, useState } from 'react';

interface ScrollRuleProps {
  className?: string;
  threshold?: number;
}

export function ScrollRule({ className = '', threshold = 0.08 }: ScrollRuleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`scroll-rule w-full h-[2px] bg-white ${visible ? 'is-visible' : ''} ${className}`}
    />
  );
}

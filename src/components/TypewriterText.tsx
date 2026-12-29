import { useEffect, useMemo, useRef, useState } from 'react';

export interface TypeSegment {
  text: string;
  className?: string;
}

interface TypewriterTextProps {
  segments: TypeSegment[];
  stepSize?: number;
  intervalMs?: number;
  waitForView?: boolean;
  className?: string;
  resetKey?: string;
}

export function TypewriterText({
  segments,
  stepSize = 2,
  intervalMs = 18,
  waitForView = false,
  className = '',
  resetKey = '',
}: TypewriterTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const fullLength = useMemo(
    () => segments.reduce((sum, seg) => sum + seg.text.length, 0),
    [segments]
  );

  const [started, setStarted] = useState(!waitForView);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStarted(true);
      setCount(fullLength);
      return;
    }

    setCount(0);
    setStarted(!waitForView);
  }, [resetKey, fullLength, waitForView]);

  useEffect(() => {
    if (!waitForView || started) return;
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [waitForView, started, resetKey]);

  useEffect(() => {
    if (!started || count >= fullLength) return;
    const id = window.setTimeout(() => {
      setCount((prev) => Math.min(fullLength, prev + stepSize));
    }, intervalMs);
    return () => window.clearTimeout(id);
  }, [started, count, fullLength, stepSize, intervalMs]);

  const isDone = count >= fullLength;

  let remaining = count;
  const rendered = segments.map((seg, idx) => {
    if (remaining <= 0) {
      return (
        <span key={idx} className={`${seg.className ?? ''} opacity-0`}>
          {seg.text}
        </span>
      );
    }
    const visibleSlice = seg.text.slice(0, remaining);
    const hiddenSlice = seg.text.slice(remaining);
    remaining -= seg.text.length;

    const showCursorHere = !isDone && remaining <= 0;

    return (
      <span key={idx} className={seg.className ?? ''}>
        {visibleSlice}
        {showCursorHere && <span className="typing-cursor" aria-hidden="true" />}
        {hiddenSlice && <span className="opacity-0">{hiddenSlice}</span>}
      </span>
    );
  });

  return (
    <p ref={containerRef} className={className}>
      {rendered}
    </p>
  );
}

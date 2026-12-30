'use client';

import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "../../lib/motion";

const DURATION_MS = 1100;

// Counts up to a value like "20+" once, when it scrolls into view.
// Renders the final value first, so it's right without JavaScript.
export const CountUp = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!el || !match || prefersReducedMotion()) return;
    const target = Number(match[1]);
    const suffix = match[2];

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
          const eased = 1 - (1 - t) ** 3;
          setShown(t < 1 ? `${Math.floor(eased * target)}${suffix}` : value);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{shown}</span>
      <span className="visually-hidden">{value}</span>
    </>
  );
};

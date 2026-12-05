"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll reveal: content fades and rises into place the first time it scrolls
 * into view. Progressive enhancement: it renders fully visible on the server
 * and with JS off; only blocks that start below the fold are hidden after
 * hydration, then revealed. Honors prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  stagger = false,
  fade = false,
}: {
  children: React.ReactNode;
  /** Stagger in ms. */
  delay?: number;
  className?: string;
  /** Animate each direct child one after another (card grids). */
  stagger?: boolean;
  /** Opacity only, no movement (for big wrappers whose children move). */
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already in view

    el.classList.add("reveal-hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("reveal-hidden");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${stagger ? "reveal-stagger" : ""} ${fade ? "reveal-fade" : ""} ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

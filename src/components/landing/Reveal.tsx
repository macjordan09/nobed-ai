"use client";

import { useEffect, useRef, useState } from "react";

// Lightweight scroll-reveal: adds `.is-visible` once the element enters the
// viewport, driving the CSS transition in globals.css. No animation library.
// Honours reduced-motion through the CSS (the class is harmless when motion
// is disabled) and reveals immediately if IntersectionObserver is missing.
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Signal that React has hydrated and cancel the layout-level reveal failsafe
    // (the failsafe only fires if this never runs, i.e. hydration failed).
    document.documentElement.classList.add("reveal-ready");
    const w = window as unknown as { __nbRevealFailsafe?: ReturnType<typeof setTimeout> };
    if (w.__nbRevealFailsafe) {
      clearTimeout(w.__nbRevealFailsafe);
      w.__nbRevealFailsafe = undefined;
    }

    const el = ref.current;
    if (!el || shown) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

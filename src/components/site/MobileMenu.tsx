"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Native disclosure, so the menu opens without JavaScript. Closes on navigation and Escape. */
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  return (
    <details
      ref={ref}
      className="nb-head__menu"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !ref.current) return;
        ref.current.open = false;
        ref.current.querySelector("summary")?.focus();
      }}
    >
      <summary aria-label="Menu">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M4 8h16M4 16h16" />
        </svg>
      </summary>
      {children}
    </details>
  );
}

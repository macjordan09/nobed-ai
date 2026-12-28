"use client";

export function PrintButton() {
  return (
    <button type="button" className="nb-btn nb-btn--line" onClick={() => window.print()}>
      Print the one-page brief
    </button>
  );
}

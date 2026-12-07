"use client";

import { useRef, type ReactNode } from "react";

export default function Rail({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const slide = (d: number) => {
    const el = ref.current;
    if (!el?.firstElementChild) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * (el.firstElementChild as HTMLElement).offsetWidth, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="hd">
        <h2>{title}</h2>
        <div>
          <button type="button" aria-label="Sebelumnya" onClick={() => slide(-1)}>
            ←
          </button>
          <button type="button" aria-label="Berikutnya" onClick={() => slide(1)}>
            →
          </button>
        </div>
      </div>
      <ul className="rail" ref={ref} tabIndex={0} aria-label="Geser untuk melihat part">
        {children}
      </ul>
    </>
  );
}

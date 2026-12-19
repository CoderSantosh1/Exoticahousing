"use client";

import { useEffect, useState } from "react";

export type Slide = { desktop: string; mobile: string; alt: string };

/** Auto-sliding banner pictures with a seamless loop. */
export default function Slideshow({ slides }: { slides: Slide[] }) {
  const [{ i, anim }, setPos] = useState({ i: 0, anim: true });
  const n = slides.length;

  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setPos((p) => (p.i >= n ? { i: 0, anim: false } : { i: p.i + 1, anim: true })), 3800);
    return () => clearInterval(t);
  }, [n]);

  return (
    <div className="overflow-hidden">
      <div
        className={`m-0 flex ${anim ? "transition-transform duration-[800ms]" : ""}`}
        style={{ transform: `translateX(${-i * 100}%)` }}
        onTransitionEnd={(e) => e.target === e.currentTarget && i >= n && setPos({ i: 0, anim: false })}
      >
        {(n > 1 ? [...slides, slides[0]] : slides).map((s, k) => (
          <div key={k} className="m-0 w-full flex-none">
            <img src={s.desktop} alt={s.alt} className="m-0 hidden h-[calc(100vh-60px)] md:block" />
            <img src={s.mobile} alt={s.alt} className="m-0 block h-[calc(100vh-60px)] md:hidden" />
          </div>
        ))}
      </div>
    </div>
  );
}

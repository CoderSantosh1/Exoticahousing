"use client";

import { useCallback, useEffect, useState } from "react";

/** Full-screen image viewer (replaces fancybox on the old site). */
export function useLightbox() {
  const [view, setView] = useState<{ list: string[]; i: number } | null>(null);
  const close = useCallback(() => setView(null), []);
  const step = useCallback((n: number) => setView((v) => v && { list: v.list, i: (v.i + n + v.list.length) % v.list.length }), []);
  const isOpen = view !== null;

  useEffect(() => {
    if (!isOpen) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [isOpen, close, step]);

  const btn = "absolute z-[1] m-0 flex size-11 items-center justify-center bg-[#1e1e1e99] text-[20px] text-white hover:bg-[#000]";
  const node = view && (
    <div role="dialog" aria-modal="true" data-lenis-prevent className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#1e1e1ee6]" onClick={close}>
      <span className="absolute top-3 left-4 text-[14px] text-[#ccc]">{view.i + 1} / {view.list.length}</span>
      <button type="button" aria-label="Close" onClick={close} className={`${btn} top-0 right-0`}>✕</button>
      <img src={view.list[view.i]} alt="" onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-auto max-w-[92vw] object-contain" />
      {view.list.length > 1 && (
        <>
          <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${btn} top-1/2 left-2`}>‹</button>
          <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }} className={`${btn} top-1/2 right-2`}>›</button>
        </>
      )}
    </div>
  );
  return { open: (list: string[], i = 0) => setView({ list, i }), node };
}

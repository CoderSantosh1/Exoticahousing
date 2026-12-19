"use client";

import { useCallback, useEffect, useState } from "react";
import { useLightbox } from "./Lightbox";

/** Three-per-row auto slider for "Key areas of impact". */
export function KeySlider({ items }: { items: { img: string; alt: string; title: string; text: string }[] }) {
  const n = items.length;
  const [{ i, anim }, setPos] = useState({ i: 0, anim: true });
  const go = useCallback((step: number) => setPos((p) => (p.i < 0 || p.i >= n ? p : { i: p.i + step, anim: true })), [n]);
  useEffect(() => {
    const t = setInterval(() => go(1), 4000);
    return () => clearInterval(t);
  }, [go]);
  const track = [...items.slice(-3), ...items, ...items.slice(0, 3)];
  const arrow = "absolute top-[-50px] z-[1] m-0 flex size-10 items-center justify-center rounded-full border border-[#707070] text-[#707070] transition-all duration-500 hover:bg-black hover:text-white max-md:top-1/2 max-md:-translate-y-[80px] max-md:border-white max-md:text-white";

  return (
    <div className="relative mt-[50px] max-md:mt-[30px]">
      <button type="button" aria-label="Previous" onClick={() => go(-1)} className={`${arrow} right-[60px] max-md:right-auto max-md:left-[10px]`}><i className="fa fa-angle-left" aria-hidden="true" /></button>
      <button type="button" aria-label="Next" onClick={() => go(1)} className={`${arrow} right-0 max-md:right-[10px]`}><i className="fa fa-angle-right" aria-hidden="true" /></button>
      <div className="mx-[-15px] overflow-hidden">
        <div
          className={`m-0 flex [--per:1] md:[--per:2] min-[1025px]:[--per:3] ${anim ? "transition-transform duration-1000" : ""}`}
          style={{ transform: `translateX(calc(${-(i + 3)} * 100% / var(--per)))` }}
          onTransitionEnd={(e) => e.target === e.currentTarget && setPos((p) => (p.i >= n ? { i: 0, anim: false } : p.i < 0 ? { i: n - 1, anim: false } : p))}
        >
          {track.map((s, k) => (
            <div key={k} className="m-0 w-full flex-none md:w-1/2 min-[1025px]:w-1/3">
              <div className="mx-[15px]">
                <div className="mb-[15px] overflow-hidden rounded-[20px]">
                  <img src={s.img} alt={s.alt} className="rounded-[20px] transition-all duration-500 hover:scale-[1.2]" />
                </div>
                <h5 className="mb-[2px]">{s.title}</h5>
                <p className="text-[#474747c7]!">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Photo cards that open a whole album. */
export function Albums({ albums }: { albums: { img: string; alt: string; title: string; photos: string[] }[] }) {
  const { open, node } = useLightbox();
  return (
    <div className="mx-[-12px] mt-[50px] flex flex-wrap max-lg:mb-[-20px]">
      {albums.map((a) => (
        <div key={a.title} className="m-0 w-full px-3 max-lg:mb-5 lg:w-4/12">
          <a href={a.photos[0]} className="block" onClick={(e) => { e.preventDefault(); open(a.photos); }}>
            <div className="relative overflow-hidden rounded-[20px]">
              <img src={a.img} alt={a.alt} className="rounded-[20px] transition-all duration-500 hover:scale-[1.2]" />
              <h5 className="absolute bottom-0 left-0 m-0 flex w-full items-center justify-between rounded-b-[20px] bg-[linear-gradient(360deg,rgb(0_0_0/.81)_0%,rgb(0_0_0/.65)_34%,#fff0_100%)] p-5 text-white">
                {a.title}
                <span className="m-0 flex size-[30px] flex-none items-center justify-center rounded-full border border-[#ffffff70] bg-white">
                  <i className="fa-solid fa-plus text-[16px] text-[#707070]" aria-hidden="true" />
                </span>
              </h5>
            </div>
          </a>
        </div>
      ))}
      {node}
    </div>
  );
}

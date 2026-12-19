"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLink, ScrollLine } from "./ui";

type Slide = { text: [string, string]; img?: [string, string]; bg?: [string, string] };

const slides: Slide[] = [
  { text: ["Marvellous. ", "It's our identity."], img: ["/images/banner1.webp", "/images/bn-m1.webp"] },
  { text: ["Grandeur. ", "It's our legacy."], img: ["/images/banner2.webp", "/images/bn-m2.webp"] },
  { text: ["Exclusivity. ", "It's our signature."], img: ["/images/banner3.webp", "/images/bn-m3.webp"] },
  { text: ["A masterpiece of", " Business architecture "], bg: ["/images/Banner-one32-23.webp", "/images/one32/Mobile-Banner-one32.webp"] },
];

const SPEED = 2000;
const WAIT = 5100;

/** Typewriter: first line, then the second line in smaller type. */
function Typed({ text: [a, b], active }: { text: [string, string]; active: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let i = 0;
    let tick: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      tick = setInterval(() => {
        setN(++i);
        if (i >= a.length + b.length) clearInterval(tick);
      }, 60);
    }, 500);
    return () => {
      clearTimeout(start);
      clearInterval(tick);
      setN(0);
    };
  }, [active, a, b]);
  return (
    <>
      {a.slice(0, n)}
      {n > a.length && <span className="block font-optima text-[60px] font-normal max-lg:text-[50px] max-md:text-[40px]">{b.slice(0, n - a.length)}</span>}
    </>
  );
}

export default function Hero() {
  const [{ cur, prev, dir }, setState] = useState({ cur: 0, prev: -1, dir: 1 });
  const [typing, setTyping] = useState(-1);
  const touch = useRef(0);

  const go = useCallback((step: number) => setState((s) => ({ cur: (s.cur + step + slides.length) % slides.length, prev: s.cur, dir: step })), []);

  useEffect(() => {
    const next = setTimeout(() => go(1), WAIT + SPEED);
    const type = setTimeout(() => setTyping(cur), prev < 0 ? 0 : SPEED);
    return () => {
      clearTimeout(next);
      clearTimeout(type);
    };
  }, [cur, prev, go]);

  return (
    <section
     
      className="relative z-0 flex h-screen w-full touch-pan-y overflow-hidden text-white max-lg:h-[600px] max-md:h-[580px]"
      onPointerDown={(e) => (touch.current = e.clientX)}
      onDragStart={(e) => e.preventDefault()}
      onPointerUp={(e) => Math.abs(e.clientX - touch.current) > 60 && go(e.clientX < touch.current ? 1 : -1)}
    >
      {slides.map((s, i) => {
        /* parallax: the frame moves a full width, its content only half as far the other way */
        const on = i === cur;
        const off = i === prev;
        const x = on ? 0 : off ? -100 * dir : 100 * dir;
        const moving = on || off ? `transform ${SPEED}ms` : undefined;
        return (
          <div key={i} className={`absolute inset-0 overflow-hidden ${on || off ? "" : "invisible"}`} style={{ transform: `translateX(${x}%)`, transition: moving }}>
            <div className="absolute inset-0 z-[1] flex items-center justify-center text-left" style={{ transform: `translateX(${-x / 2}%)`, transition: moving }}>
              {s.img && (
                <>
                  <img src={s.img[0]} alt="Banner Image" className="m-0 hidden min-[993px]:block" />
                  <img src={s.img[1]} alt="Banner Mobile Image" className="m-0 block min-[993px]:hidden" />
                </>
              )}
              {s.bg && (
                <>
                  <div className="absolute inset-0 -z-[2] bg-cover bg-center max-md:hidden" style={{ backgroundImage: `url(${s.bg[0]})` }} />
                  <div className="absolute inset-0 -z-[2] bg-cover bg-center md:hidden" style={{ backgroundImage: `url(${s.bg[1]})` }} />
                  <div className="absolute inset-0 -z-[1] bg-[#00000075] max-md:bg-[#0009]" />
                </>
              )}
              <div className="wrap absolute inset-x-0 h-[300px] text-left font-optima text-[70px] leading-none font-medium max-lg:h-[200px] max-md:h-[100px] max-md:text-[50px] lg:pt-[95px]">
                <Typed text={s.text} active={on && typing === i} />
              </div>
              {s.bg && (
                <>
                  <div className="wrap absolute bottom-[28%] max-[1399px]:bottom-[30%] max-md:bottom-[13%] min-[1499px]:bottom-[35%] lg:pt-[95px]">
                    <ArrowLink href="/exotica-one32/" light>GET TO KNOW MORE</ArrowLink>
                  </div>
                  <div className="wrap absolute bottom-[5%] text-[14px] leading-[21px] max-md:bottom-[2%] lg:pt-[95px]">RERA Registration No. UPRERAPRJ731857/04/2025</div>
                </>
              )}
              <div className={`absolute inset-x-0 bottom-0 z-[1] ${s.bg ? "max-md:hidden" : ""}`}>
                <ScrollLine />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

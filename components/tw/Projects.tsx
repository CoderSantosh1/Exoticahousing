"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLink, Reveal, Video } from "./ui";

const projects = [
  { href: "/dreamville", img: "Exotica-Dreamville", name: "Exotica Dreamville", alt: "Exotica Dreamville residential project in Ghaziabad" },
  { href: "/fresco", img: "Exotica-Fresco", name: "Exotica Fresco", alt: "Exotica Fresco residential apartments" },
  { href: "/exotica-elegance", img: "Exotica-Elegance", name: "Exotica Elegance", alt: "Exotica Elegance residential project" },
  { href: "/exotica-eastern-court", img: "Exotica-Eastern-Court", name: "Exotica Eastern Court", alt: "Exotica Eastern Court residential project" },
  { href: "/exotica-east-square", img: "Exotica-East-Square", name: "Exotica East Square", alt: "Exotica East Square commercial development" },
];
const N = projects.length;
/* last two + all + first two, so the loop has no visible seam */
const track = [...projects.slice(-2), ...projects, ...projects.slice(0, 2)];

function Carousel() {
  const [{ i, anim }, setPos] = useState({ i: 0, anim: true });
  const go = useCallback((step: number) => setPos((p) => (p.i < 0 || p.i >= N ? p : { i: p.i + step, anim: true })), []);

  const [paused, setPaused] = useState(false);
  const start = useRef(0);
  const swiped = useRef(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 2500 + 1200);
    return () => clearInterval(t);
  }, [go, paused]);

  const wrapAround = () => setPos((p) => (p.i >= N ? { i: 0, anim: false } : p.i < 0 ? { i: N - 1, anim: false } : p));

  const arrow = "absolute top-1/2 z-[1] m-0 flex h-[50px] w-[30px] -translate-y-1/2 items-center justify-center border border-[#ffffff70] bg-[#00000057] text-[16px] text-white transition-all duration-500 hover:bg-white hover:text-black";

  return (
    <div className="relative mt-[30px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        className="mx-[-6px] touch-pan-y overflow-hidden"
        onPointerDown={(e) => {
          start.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const moved = e.clientX - start.current;
          if (Math.abs(moved) <= 50) return;
          swiped.current = true;
          go(moved < 0 ? 1 : -1);
        }}
        onClickCapture={(e) => swiped.current && e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <div
          className={`m-0 flex [--per:1] md:[--per:2] ${anim ? "transition-transform duration-[1200ms] ease-in-out" : ""}`}
          style={{ transform: `translateX(calc(${-(i + 2)} * 100% / var(--per)))` }}
          onTransitionEnd={(e) => e.target === e.currentTarget && wrapAround()}
        >
          {track.map((p, k) => (
            <div key={k} className="m-0 w-full flex-none md:w-1/2">
              <div className="mx-[6px] overflow-hidden">
                <a href={p.href} className="relative block h-[400px] overflow-hidden rounded-[20px]">
                  <img src={`/images/${p.img}.webp`} alt={p.alt} className="transition-all duration-500 max-md:h-[60vh]" />
                  <div className="absolute bottom-0 flex w-full items-center justify-between bg-[linear-gradient(to_bottom,#fff0_-10%,rgb(0_0_0/.9)_110%)] p-[15px]">
                    <h5 className="m-0 font-benton! text-[14px] text-white uppercase">
                      {p.name} <span className="mt-[5px] block text-[12px]">Completed</span>
                    </h5>
                    <span className="m-0 flex size-10 items-center justify-center rounded-full border border-[#ffffff70] bg-[#00000057] transition-all duration-500 hover:bg-black">
                      <i className="fa fa-angle-right -rotate-45 text-[16px] text-white" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" aria-label="Previous project" onClick={() => go(-1)} className={`${arrow} left-[5px] rounded-r-[100px]`}><i className="fa fa-angle-left" aria-hidden="true" /></button>
      <button type="button" aria-label="Next project" onClick={() => go(1)} className={`${arrow} right-[5px] rounded-l-[100px]`}><i className="fa fa-angle-right" aria-hidden="true" /></button>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="overflow-hidden bg-sand">
      <div className="overflow-hidden max-md:pb-[45px]">
        <div className="wrap">
          <Reveal as="h2" className="title">
            <span className="block">Crafted spaces.<br /> Cherished moments.</span>
          </Reveal>
          <div className="mx-[-12px] flex flex-wrap">
            <div className="m-0 w-full px-3 lg:w-5/12" />
            <div className="m-0 w-full px-3 lg:w-7/12">
              <div className="mx-5 overflow-hidden max-lg:mx-0 lg:mb-12">
                <Reveal as="p">
                  <span className="block">At Exotica, we believe that luxury lies in the details; in the morning light that spills into your living room, in the quiet corners that bring peace after a long day, in the spaces that host your milestones. Each home is an ode to thoughtful design and purposeful living, blending aesthetic elegance with enduring value. No matter what your destination is, your journey begins here.</span>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-[-12px] flex flex-wrap">
          <div className="m-0 w-5/12 px-3 max-lg:hidden">
            <div className="h-screen overflow-hidden">
              <Video src="/video/homevideo.mp4" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="m-0 flex w-full min-w-0 items-center px-3 lg:w-7/12">
            <div className="mx-5 min-w-0 flex-1 overflow-hidden max-lg:mx-0 max-lg:px-[30px] max-lg:pb-10 max-md:mx-[30px] max-md:px-0 max-md:pb-0">
              <h3 className="max-lg:mt-[60px] max-md:mt-10 max-md:text-[30px]">RESIDENTIAL</h3>
              <Carousel />
              <div className="max-md:text-center">
                <span className="inline-block">
                  <ArrowLink href="/residential" className="my-[25px] after:bottom-0! max-md:mb-0">DISCOVER MORE</ArrowLink>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

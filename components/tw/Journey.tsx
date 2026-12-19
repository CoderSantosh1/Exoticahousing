"use client";

import { useEffect, useRef } from "react";
import items from "@/content/journey.json";
import { Reveal } from "./ui";

type Item = { title: string; text?: string; points?: string[] };

/** Company timeline; the black line grows as you scroll down it. */
export default function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const rect = root.current!.getBoundingClientRect();
      if (rect.top < window.innerHeight - 200 && rect.bottom > 0) {
        const percent = ((window.innerHeight - rect.top) / rect.height) * 100;
        line.current!.style.height = `${Math.min(Math.max(percent, 10), 100)}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={root} className="relative mx-auto mt-[50px] flex max-w-[800px] flex-col before:absolute before:top-[10px] before:left-1/2 before:h-full before:w-px before:-translate-x-1/2 before:bg-[#ccc] before:content-[''] max-md:before:left-0">
      <div ref={line} className="absolute top-[10px] left-1/2 z-[1] m-0 h-[10px] w-px -translate-x-1/2 bg-black transition-[height] duration-300 max-md:left-0" />
      {(items as Item[]).map((it, i) => {
        const right = i % 2 === 0; // the first entry sits on the right
        const last = i === items.length - 1;
        return (
          <div
            key={it.title}
           
            className={`relative m-0 w-[400px] max-w-[400px] before:absolute before:top-[5px] before:size-5 before:rounded-full before:border-4 before:border-sand before:bg-black before:outline-1 before:outline-black before:content-[''] max-lg:max-w-[350px] max-md:w-full max-md:pr-0 max-md:pl-[25px] max-md:text-left max-md:before:right-auto max-md:before:-left-[10px] ${
              right ? "ml-auto pl-10 text-left before:-left-[10px] max-lg:before:-left-2" : "pr-10 text-right before:-right-[10px] max-lg:before:-right-2"
            } ${last ? "pb-0" : right ? "pb-10 max-md:pb-[35px]" : "pb-10"}`}
          >
            <Reveal as="h4" className="text-[30px]">{it.title}</Reveal>
            {it.text && <Reveal as="p">{it.text}</Reveal>}
            {it.points && (
              <ul>
                {it.points.map((point) => (
                  <li key={point} className="py-[5px] font-freight text-[16px] leading-[24px] text-[#474747]">
                    <i className="fa-solid fa-minus pr-2" /> {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

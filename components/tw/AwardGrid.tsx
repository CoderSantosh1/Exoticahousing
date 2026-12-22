"use client";

import { useLightbox } from "./Lightbox";

export default function AwardGrid({ awards }: { awards: { src: string; alt: string; title: string }[] }) {
  const { open, node } = useLightbox();
  return (
    <div className="mx-[-12px] flex flex-wrap">
      {awards.map((a, i) => (
        <div key={a.src} className="m-0 w-full px-3 md:w-1/2 lg:w-4/12">
          <div className="group relative mt-[25px] w-full">
            <a href={a.src} className="block" onClick={(e) => { e.preventDefault(); open(awards.map((x) => x.src), i); }}>
              <div className="relative w-full overflow-hidden rounded-t-[20px]">
                <img loading="lazy" decoding="async" src={a.src} alt={a.alt} className="h-full transition-all duration-[850ms] group-hover:scale-110" />
              </div>
              <div className="relative z-[2] flex w-full items-center justify-between gap-4 pt-[15px] transition-all duration-[850ms]">
                <p className="m-0 text-left text-[20px]! text-black!">{a.title}</p>
                <div className="relative m-0">
                  <span className="flex size-10 items-center justify-center rounded-[100px] border border-black transition-all duration-500 group-hover:bg-black">
                    <i className="fa fa-angle-right -rotate-[40deg] text-black transition-all duration-500 group-hover:text-white" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      ))}
      {node}
    </div>
  );
}

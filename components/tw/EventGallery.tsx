"use client";

import { useLightbox } from "./Lightbox";

export const zoomCard = "h-[50vh] overflow-hidden border border-sand max-lg:h-auto";

/** Grid of photos that open in the viewer. */
export default function EventGallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const { open, node } = useLightbox();
  return (
    <div className="mx-[-12px] flex flex-wrap">
      {photos.map((p, i) => (
        <div key={p.src} className="m-0 w-full px-3 md:w-1/2 lg:w-4/12">
          <div className="group relative mt-[25px] w-full max-lg:mt-[15px]">
            <a href={p.src} className="block" onClick={(e) => { e.preventDefault(); open(photos.map((x) => x.src), i); }}>
              <div className={`${zoomCard} relative rounded-[12px]`}>
                <img loading="lazy" decoding="async" src={p.src} alt={p.alt} className="h-full transition-all duration-[850ms] group-hover:scale-110" />
              </div>
            </a>
          </div>
        </div>
      ))}
      {node}
    </div>
  );
}

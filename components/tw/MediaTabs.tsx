"use client";

import { Fragment, useState } from "react";
import { useLightbox } from "./Lightbox";

export type Coverage = { href: string; img: string; alt: string; name: string };
export type NewsItem = { full: string; thumb: string };
export type EventItem = { href: string; img: string; date: string; title: string };

const TABS = [
  ["news", "News"],
  ["event", "Events"],
  ["video", "Videos"],
] as const;
type Tab = (typeof TABS)[number][0];

const grid = "mx-[-12px] flex flex-wrap";
const cell = "m-0 w-full px-3 md:w-1/2 lg:w-4/12";
const newsCard = "group relative mt-[25px] w-full max-lg:mt-[15px]";
const picture = "relative h-[50vh] w-full overflow-hidden border border-sand max-lg:h-auto";
const zoom = "h-full transition-all duration-[850ms] group-hover:scale-110";
const heading = "mb-[30px] text-center text-[60px] leading-none max-[993px]:text-[40px] max-[993px]:font-semibold";

function More({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className="mt-[30px] text-center">
      <button type="button" onClick={onClick} className="relative inline-flex items-center text-[12px] leading-[18px] tracking-[2px] text-black after:absolute after:bottom-[-5px] after:left-0 after:h-px after:w-full after:bg-black after:transition-all after:duration-500 after:content-[''] hover:after:right-0 hover:after:left-auto hover:after:w-0">
        {label}
        <svg viewBox="0 0 15.66 8.96" className="ml-[10px] inline-block w-5" fill="none" stroke="#231f20" strokeWidth=".75">
          <line y1="4.48" x2="15.13" y2="4.48" />
          <polyline points="10.92 .27 15.13 4.48 10.92 8.69" />
        </svg>
      </button>
    </div>
  );
}

/** News / Events / Videos tabs of the media page, six items at a time. */
export default function MediaTabs({ coverage, news, events, videos }: { coverage: Coverage[]; news: NewsItem[]; events: EventItem[]; videos: string[] }) {
  const [tab, setTab] = useState<Tab>("news");
  const [count, setCount] = useState({ news: 6, event: 6, video: 6 });
  const { open, node } = useLightbox();
  const more = (t: Tab) => () => setCount((c) => ({ ...c, [t]: c[t] + 6 }));

  return (
    <div className={grid}>
      <div className="mr-0 hidden w-full px-3 lg:block lg:w-7/12" />
      <div className="mr-0 w-full px-3 lg:w-5/12">
        <div className="flex h-full items-end justify-end max-md:flex-wrap max-md:items-center max-md:justify-center max-md:pt-[22px]">
          <ul className="m-0 flex flex-wrap justify-end text-[#8C8C8C]">
            {TABS.map(([id, label], i) => (
              <Fragment key={id}>
              <li className="mx-3 my-0 flex items-center">
                <span className="m-0">
                  <button type="button" onClick={() => setTab(id)} className={`border-0 border-b border-transparent p-0 text-[14px] leading-[21px] tracking-[1.5px] uppercase ${tab === id ? "text-black" : "text-[#8C8C8C]"}`}>
                    {label}
                  </button>
                </span>
                </li>
              {i < TABS.length - 1 && "/ "}
              </Fragment>
            ))}
          </ul>
        </div>
      </div>
      <div className="w-full px-3">
        <div className="mt-10 max-md:mt-[25px]">
          {tab === "news" && (
            <>
              <h3 className={heading}>Media Coverage</h3>
              <div className="mb-[50px] grid grid-cols-6 gap-[15px] overflow-hidden max-[993px]:grid-cols-2">
                {coverage.map((c) => (
                  <div key={c.href} className="m-0 w-full rounded-[8px] bg-white p-[10px] shadow-[0_1px_10px_#c5c5c5]">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="block text-black">
                      <div><img loading="lazy" decoding="async" src={c.img} alt={c.alt} /></div>
                      <div>
                        <h3 className="mt-2 mb-0 text-center font-benton! text-[15px] tracking-normal max-[993px]:text-[13px]">{c.name}</h3>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
              <h3 className={heading}>Media Gallery</h3>
              <div className={grid}>
                {news.slice(0, count.news).map((n, i) => (
                  <div key={n.thumb} className={cell}>
                    <div className={newsCard}>
                      <a href={n.full} className="block" onClick={(e) => { e.preventDefault(); open(news.map((x) => x.full), i); }}>
                        <div className={`${picture} rounded-[12px]`}><img loading="lazy" decoding="async" src={n.thumb} alt="Exotica Housing media coverage" className={zoom} /></div>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              {count.news < news.length && <More label="Load More News" onClick={more("news")} />}
            </>
          )}
          {tab === "event" && (
            <>
              <div className={grid}>
                {events.slice(0, count.event).map((e) => (
                  <div key={e.href} className={cell}>
                    <div className={newsCard}>
                      <a href={e.href} className="block">
                        <div className={`${picture} rounded-t-[12px]`}><img loading="lazy" decoding="async" src={e.img} alt={e.title} className={zoom} /></div>
                        <div className="bg-sand pb-[10px]">
                          <small className="text-[14px]">{e.date}</small>
                          <div className="flex w-full items-center justify-between gap-4 pt-[15px]">
                            <p className="m-0 text-left text-[20px]! text-black!">{e.title}</p>
                            <span className="m-0 flex size-10 items-center justify-center rounded-[100px] border border-black transition-all duration-500 group-hover:bg-black">
                              <i className="fa fa-angle-right -rotate-[40deg] text-black group-hover:text-white" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              {count.event < events.length && <More label="Load More Events" onClick={more("event")} />}
            </>
          )}
          {tab === "video" && (
            <>
              <div className={grid}>
                {videos.slice(0, count.video).map((v) => (
                  <div key={v} className={`${cell} mb-4`}>
                    <iframe width="100%" height="300" src={v} title="Exotica Housing video" allowFullScreen />
                  </div>
                ))}
              </div>
              {count.video < videos.length && <More label="Load More Videos" onClick={more("video")} />}
            </>
          )}
        </div>
      </div>
      {node}
    </div>
  );
}

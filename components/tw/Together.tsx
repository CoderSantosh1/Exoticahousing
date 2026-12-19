"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLink } from "./ui";

const events = [
  { id: 2, img: 11, title: "Senior Citizens Day", date: "21 Aug 2018" },
  { id: 1, img: 1, title: "Corporate Warriors", date: "01 Jun 2017" },
];
const heading = "Together, we create more than spaces. We create stories.";

/** On laptops the section is pinned while an events panel slides in and scrolls. */
export default function Together() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 992px)", () => {
      const q = gsap.utils.selector(root);
      const list = q("[data-list]")[0] as HTMLElement;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + (window.innerHeight + list.scrollHeight), scrub: 0.5, pin: true, invalidateOnRefresh: true },
      });
      tl.to(q("[data-panel]"), { x: 0, ease: "none", duration: 0.5 });
      tl.to(q("[data-hide]"), { x: -280, opacity: 0, ease: "none", duration: 0.5 }, 0.01);
      tl.to(q("[data-head]"), { y: 0, opacity: 1, ease: "none", duration: 0.3 }, 0.03);
      tl.to(list, { y: () => -(list.scrollHeight - window.innerHeight), ease: "none", duration: 2 }, 0.01);
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="m-0">
      <div ref={root} className="relative h-screen overflow-hidden bg-[url(/images/event-banner.webp)] bg-cover bg-center py-20 max-lg:h-auto max-lg:bg-sand max-lg:bg-none max-lg:pb-[50px] max-lg:pt-0 max-md:border-t max-md:border-[#d2d2d2]">
        <div className="pb-10 max-md:pb-[15px] lg:hidden">
          <img src="/images/event-banner.webp" alt="" className="max-md:hidden" />
          <div className="wrap flex flex-col items-center justify-center">
            <h2 className="title pt-10 text-black">{heading}</h2>
          </div>
        </div>

        <div data-panel className="absolute right-0 top-0 m-0 h-full w-2/5 bg-sand [transform:translateX(100%)] max-lg:relative max-lg:w-full max-lg:[transform:none]">
          <div data-head className="absolute z-[1] w-full bg-sand pb-5 pl-[45px] pr-[30px] pt-[110px] opacity-0 [transform:translateY(30px)] max-md:hidden">
            <h2 className="title text-[35px]! text-black">{heading}</h2>
          </div>
          <div data-list className="absolute w-full p-[45px] [transform:translateY(88%)] max-lg:relative max-lg:px-[37px] max-lg:py-0 max-lg:[transform:none]">
            {events.map((e) => (
              <a key={e.id} href={`/events-gallery?event_category_id=${e.id}`} className="mb-[30px] block text-black">
                <img src={`/uploads/events/${e.img}.webp`} alt={`Exotica Housing event photo ${e.img}, celebration with residents and team, Noida`} className="rounded-[20px]" />
                <h5 className="mt-5">
                  {e.title} <span className="mt-[5px] block text-[13px] text-[#929292]">{e.date}</span>
                </h5>
              </a>
            ))}
            <div className="max-md:text-center">
              <ArrowLink href="/media">DISCOVER MORE</ArrowLink>
            </div>
          </div>
        </div>

        <div className="wrap flex h-full flex-col items-center justify-center max-lg:hidden">
          <h2 data-hide className="title text-center text-white">
            Together, we create more than spaces.
            <br /> We create stories.
          </h2>
        </div>
      </div>
    </div>
  );
}

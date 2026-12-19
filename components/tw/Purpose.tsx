"use client";

import { useState } from "react";

const panels = [
  {
    img: "/images/Driven-banner.webp",
    alt: "Exotica Housing leadership and vision for quality real estate development",
    heading: ["Driven", "by purpose.", " Defined", " by passion."],
    text: "From humble beginnings to iconic landmarks, our journey has been guided by a singular belief, that excellence is not an act, but a habit. Every home we craft is a reflection of this philosophy, blending timeless design with modern sensibilities.",
  },
  {
    img: "/images/about1hover.webp",
    alt: "Exotica Housing residential development and community spaces",
    heading: ["Vision", " with a", " heartbeat."],
    text: "We envision a future where every Exotica project becomes a living testament to what’s possible when passion meets purpose. As we explore new horizons in construction and design, our mission remains constant: to offer homes that enrich lives and elevate lifestyles.",
  },
];

/** Cloud panel; hovering a half swaps in its photo and text. On phones the two are simply stacked. */
export default function Purpose() {
  const [active, setActive] = useState(-1);

  return (
    <div className="bg-sand pb-20 max-lg:pb-10">
      <div className="wrap relative">
        {panels.map((p, i) => (
          <div
            key={p.img}
           
            className={`absolute top-0 left-[13px] z-10 flex h-full w-[calc(100%-25px)] flex-col justify-center overflow-hidden rounded-[30px] p-[60px] transition-all duration-200 max-lg:visible max-lg:static max-lg:w-full max-lg:bg-none! max-lg:p-0 max-lg:opacity-100 max-md:rounded-none lg:after:absolute lg:after:bottom-0 lg:after:left-0 lg:after:-z-[1] lg:after:h-full lg:after:w-full lg:after:bg-[linear-gradient(to_right,#00000066_52%,transparent_69%)] lg:after:content-[''] ${i === 0 ? "max-lg:mb-[45px]" : ""} ${active === i ? "" : "invisible opacity-0"}`}
            style={{ background: `url(${p.img}) center center / cover` }}
          >
            <img src={p.img} alt={p.alt} className="mb-5 rounded-[20px] max-md:h-[280px] lg:hidden" />
            <p className="ml-0 max-w-[500px] tracking-[.5px] text-white max-lg:max-w-full max-lg:text-[#424242]">{p.text}</p>
          </div>
        ))}

        <div className={`relative z-[2] h-screen max-h-[650px] rounded-[30px] bg-[url(/images/cloudbg.webp)] bg-cover bg-center transition-all duration-200 max-lg:hidden ${active < 0 ? "" : "invisible opacity-0"}`}>
          <div className="mx-[-12px] flex h-full">
            {panels.map((p, i) => (
              <div key={p.img} className="relative m-0 flex h-full w-1/2 items-center justify-center px-3">
                <h3 className="text-[50px] text-white">
                  {p.heading.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </h3>
                {i === 0 && <span className="absolute top-0 right-3 h-full w-px bg-[#ffffff5e]" />}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 z-[11] flex max-lg:hidden" onMouseLeave={() => setActive(-1)}>
          {panels.map((p, i) => (
            <div key={p.img} className="m-0 h-full w-1/2" onMouseEnter={() => setActive(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Reveal } from "./ui";

const projects = [
  { href: "/dreamville", img: "project1.jpg", name: "Exotica Dreamville", alt: "Exotica Housing residential project" },
  { href: "/fresco", img: "Exotica-Fresco.jpg", name: "Exotica Fresco", alt: "Exotica Fresco residential project, Sector 137, Noida" },
  { href: "/exotica-elegance", img: "Exotica-Elegance.jpg", name: "Exotica Elegance", alt: "Exotica Elegance residential project by Exotica Housing" },
  { href: "/exotica-eastern-court", img: "Exotica-Eastern-Court.jpg", name: "Exotica Eastern Court", alt: "Exotica Eastern Court residential project by Exotica Housing" },
  { href: "/exotica-east-square", img: "exotica-east-square-16.webp", name: "Exotica East Square", alt: "Exotica East Square residential project by Exotica Housing" },
];
/* both tabs list the same projects: all of them are delivered */
const tabs = ["ALL", "DELIVERED"];

export default function ProjectGrid() {
  const [tab, setTab] = useState(0);

  return (
    <div className="mx-[-12px] flex flex-wrap">
      <div className="m-0 w-full px-3 lg:w-7/12">
        <Reveal as="p">Step into a space where every corner holds a memory, every moment echoes with laughter, and every dream finally feels at home.</Reveal>
      </div>
      <div className="m-0 w-full px-3 lg:w-5/12">
        <div className="flex h-full items-end justify-end pb-[3px] max-md:flex-wrap max-md:items-center max-md:justify-center max-md:pt-[22px]">
          <div role="tablist" className="m-0 flex flex-wrap items-baseline justify-end text-[#8c8c8c]">
            {tabs.map((label, i) => (
              <span key={label} className="m-0 flex items-baseline">
                {i > 0 && " / "}
                <button type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`mx-3 text-[14px] leading-[21px] tracking-[1.5px] uppercase ${tab === i ? "text-black" : "text-[#8c8c8c]"}`}>
                  {label}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div key={tab} className="m-0 mt-10 max-md:mt-[22px] w-full animate-[fade-in_.3s] px-3">
        <div className="mx-[-12px] flex flex-wrap gap-y-6">
          {projects.map((p) => (
            <div key={p.href} className="m-0 w-full px-3 md:w-1/2 lg:w-1/3">
              <Reveal as="a" className="group relative block overflow-hidden rounded-[20px]" href={p.href}>
                <img src={`/images/${p.img}`} alt={p.alt} className="transition-all duration-500 group-hover:scale-105" />
                <div className="absolute top-0 left-0 h-full w-full p-[26px] text-center max-md:p-[18px]">
                  <h3 className="m-0 text-[32px] tracking-[.37px] text-white max-md:text-[28px]">{p.name}</h3>
                  <span className="relative mt-[7px] inline-block text-[12px] leading-[18px] tracking-[2.4px] text-white [font-family:'BentonSans_Regular'] after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-full after:bg-white after:transition-all after:duration-500 after:content-[''] group-hover:after:right-0 group-hover:after:left-auto group-hover:after:w-0">
                    KNOW MORE
                  </span>
                </div>
                <img src="/images/regis.svg" alt="RERA registered project icon, Exotica Housing" className="absolute right-7 bottom-[18px] h-[95px] w-[95px]! opacity-64" />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

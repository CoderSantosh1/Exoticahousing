"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "ABOUT US" },
  { href: "/residential", label: "RESIDENTIAL" },
  { href: "/exotica-one32/", label: "COMMERCIAL" },
];

const linkCls =
  "relative inline-block text-[13px] leading-[19.5px] tracking-[1.5px] text-white uppercase after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-500 after:content-[''] hover:after:right-0 hover:after:w-full max-lg:text-[24px] max-lg:leading-[36px]";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [up, setUp] = useState(false);

  useEffect(() => {
    let last = 0;
    let moved = false;
    const onScroll = () => {
      moved = true;
      setDark(window.innerWidth >= 992 ? window.scrollY > 1 : window.scrollY >= 100);
    };
    // hide on the way down, show on the way up
    const timer = setInterval(() => {
      if (!moved) return;
      moved = false;
      const y = window.scrollY;
      if (Math.abs(last - y) <= 5) return;
      if (y > last && y > 96) {
        setUp(true);
        setOpen(false);
      } else if (y + window.innerHeight < document.documentElement.scrollHeight) setUp(false);
      last = y;
    }, 250);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const bar = "block h-[2px] w-[30px] bg-white transition-all duration-300";

  return (
    <nav
     
      className={`fixed inset-x-0 z-[99] py-5 backdrop-blur-[10px] transition-all duration-1000 max-lg:py-[10px] max-md:py-[15px] ${up ? "top-[-140px] max-md:top-[-120px]" : "top-0"} ${dark ? "bg-black lg:animate-[nav-dark_.6s]" : "animate-[nav-enter_1s_forwards] bg-[#00000054]"}`}
    >
      <div className="wrap flex flex-wrap items-center justify-between">
        <a href="/" className="m-0 py-[5px] text-[20px] leading-[30px]">
          <img src="/images/exotica-white.svg" alt="logo" className="w-[180px]!" />
        </a>
        <button type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="m-0 h-[30px] lg:hidden">
          <span className={`${bar} mt-[6px] ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`${bar} mt-[6px] ${open ? "opacity-0" : ""}`} />
          <span className={`${bar} my-[6px] ${open ? "translate-y-[-9px] -rotate-45" : ""}`} />
        </button>
        <div className={`w-full overflow-hidden transition-[height] duration-300 lg:block lg:h-auto lg:w-auto lg:flex-1 lg:overflow-visible ${open ? "h-[calc(100vh-70px)]" : "h-0"}`}>
          <ul className="flex flex-col max-lg:mt-20 lg:flex-row lg:justify-center lg:pb-1 lg:pl-4">
            {links.map((l) => (
              <li key={l.href} className="mx-[21px] max-lg:my-[18px] max-lg:text-center lg:my-0">
                <a href={l.href} className={linkCls}>{l.label}</a>
              </li>
            ))}
            <li className="mx-[21px] my-[18px] text-center lg:hidden">
              <a href="/contact-us" className={linkCls}>CONTACT US</a>
            </li>
          </ul>
        </div>
        <a href="/contact-us" className="m-0 rounded-[50px] border border-white px-[19px] py-[7px] text-[13px] leading-[20px] tracking-[1.5px] text-white uppercase transition-all duration-500 hover:bg-white hover:text-black max-lg:hidden">
          Contact Us
        </a>
      </div>
    </nav>
  );
}

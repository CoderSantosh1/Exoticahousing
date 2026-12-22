"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/** Fades an element up the first time it is scrolled into view (the old "wow fadeInUp"). */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }: { as?: ElementType; delay?: number; className?: string; children?: ReactNode; href?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag {...rest} ref={ref} className={`${className} ${shown ? "animate-[fade-up_1s_both]" : "invisible"}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </Tag>
  );
}

/** Muted looping background video. */
export function Video({ src, className }: { src: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  /* the file is downloaded only when the video is close to the screen */
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "300px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} preload="none" loop muted playsInline>
      <source src={src} type="video/mp4" />
    </video>
  );
}

/** Underlined text link with an arrow. */
export function ArrowLink({ href, children, className = "", light = false, newTab = false }: { href: string; children: ReactNode; className?: string; light?: boolean; newTab?: boolean }) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      className={`relative inline-flex items-center text-[12px] leading-[18px] tracking-[2px] after:absolute after:bottom-[-5px] after:left-0 after:h-px after:w-full after:transition-all after:duration-500 after:content-[''] hover:after:right-0 hover:after:left-auto hover:after:w-0 ${light ? "text-white after:bg-white/35" : "text-black after:bg-black"} ${className}`}
    >
      {children}
      <svg viewBox="0 0 15.66 8.96" className="ml-[10px] inline-block w-5" fill="none" stroke={light ? "#fff" : "#231f20"} strokeWidth=".75">
        <line y1="4.48" x2="15.13" y2="4.48" />
        <polyline points="10.92 .27 15.13 4.48 10.92 8.69" />
      </svg>
    </a>
  );
}

export const Spinner = () => <span className="size-8 animate-[spin-ring_.75s_linear_infinite] rounded-full border-4! border-current border-r-transparent!" role="status" />;

/** The moving hairline at the bottom of a banner. */
export const ScrollLine = () => (
  <>
    <span className="absolute bottom-0 left-1/2 ml-[-.5px] h-[100px] w-px bg-white/20 max-md:h-[65px]" />
    <span className="absolute bottom-0 left-1/2 ml-[-.5px] h-[100px] w-px animate-[scroll-line_2s_cubic-bezier(.77,0,.175,1)_infinite] bg-white max-md:h-[65px]" />
  </>
);

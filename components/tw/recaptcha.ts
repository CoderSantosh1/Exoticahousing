"use client";

import { useEffect, useRef } from "react";

const SITEKEY = "6Le8_7IrAAAAANkwgsNfELdmZ-R-J9y-ISAHjuqR";
const SRC = "https://www.google.com/recaptcha/api.js?render=explicit";

type Captcha = { ready(cb: () => void): void; render(el: HTMLElement, o: { sitekey: string }): number; getResponse(id: number): string; reset(id: number): void };
declare global {
  interface Window { grecaptcha?: Captcha }
}

/** Renders Google's "I'm not a robot" box into `box`. */
export function useRecaptcha() {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);

  useEffect(() => {
    if (!box.current) return;
    const render = () =>
      window.grecaptcha?.ready(() => {
        if (widget.current === null && box.current) widget.current = window.grecaptcha!.render(box.current, { sitekey: SITEKEY });
      });
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    if (window.grecaptcha) render();
    else script.addEventListener("load", render);
    return () => script.removeEventListener("load", render);
  }, []);

  return {
    box,
    token: () => (widget.current === null ? "" : window.grecaptcha!.getResponse(widget.current)),
    reset: () => {
      if (widget.current !== null) window.grecaptcha!.reset(widget.current);
    },
  };
}

"use client";

import { useState } from "react";
import faq from "@/content/faq-one32.json";

/** One answer open at a time. */
export default function Faq({ items = faq as [string, string][], html = false }: { items?: [string, string][]; html?: boolean }) {
  const [open, setOpen] = useState(-1);

  return (
    <div className="w-[85%] overflow-hidden max-lg:w-full">
      {items.map(([question, answer], i) => (
        <div key={question} className={`mb-[15px] overflow-hidden rounded-[5px] border border-[#dee2e6] border-b-[#ddd]! ${i > 0 ? "border-t-0" : ""}`}>
          <button
           
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
            className="relative flex w-full items-center justify-between bg-[#f7f7f7] px-5 py-[15px] text-left font-optima text-[18px] leading-[27px] font-bold text-[#474747] transition-colors duration-300 hover:bg-[#e0e0e0]"
          >
            <span className="m-0">{question}</span>
            <span className="m-0">{open === i ? "−" : "+"}</span>
          </button>
          <div className={`overflow-hidden bg-white px-5 transition-all duration-400 ${open === i ? "max-h-[400px] py-[15px]" : "max-h-0"}`}>
            {html ? <p className="my-[15px]!" dangerouslySetInnerHTML={{ __html: answer }} /> : <p className="my-[15px]!">{answer}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

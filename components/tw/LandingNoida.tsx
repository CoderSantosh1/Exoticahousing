"use client";

import { useEffect, useState, type FormEvent } from "react";
import { sendForm } from "./forms";
import { Disclaimer } from "./Popups";
import { Spinner } from "./ui";

const PHONE = "tel:+918010137137";
const img = "/images/landing-img";

export function LandingNav() {
  const [open, setOpen] = useState(false);
  const [brochure, setBrochure] = useState(false);
  const link = "relative text-[13px] tracking-[1.5px] text-white uppercase after:absolute after:-bottom-px after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-500 after:content-[''] hover:after:w-full";
  const bar = "mx-auto my-[6px] block h-[2px] w-[30px] bg-white transition-all duration-300";

  return (
    <>
      <nav className="sticky top-0 z-[99] bg-black py-[2px]">
        <div className="wrap flex flex-wrap items-center justify-between lg:flex-nowrap">
          <a href="/" className="m-0 py-[5px]">
            <img src="/images/exotica-white.svg" alt="logo" className="w-[180px]" />
          </a>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="m-0 px-3 py-1 lg:hidden">
            <span className={`${bar} ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`${bar} ${open ? "opacity-0" : ""}`} />
            <span className={`${bar} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
          <ul className={`m-0 lg:flex lg:flex-1 ${open ? "block h-[calc(100vh-70px)] w-full text-center max-lg:pt-6" : "hidden"}`}>
            {[["Home", "/"], ["Overview", "#overview"], ["Amenities", "#amenities"], ["Location", "#location"]].map(([label, href]) => (
              <li key={label} className="mx-[21px] max-lg:my-3 lg:m-0 lg:mx-[21px]">
                <a href={href} onClick={() => setOpen(false)} className={link}>{label}</a>
              </li>
            ))}
            <li className="mx-[21px] max-lg:my-3 lg:m-0 lg:mr-auto lg:ml-[21px]">
              <button type="button" onClick={() => { setOpen(false); setBrochure(true); }} className={link}>Download Brochure</button>
            </li>
          </ul>
          <a href={PHONE} className="flex w-max items-center gap-[7px] max-md:hidden rounded-[40px] border border-white bg-black py-[6px] pr-[15px] pl-[6px] text-[15px] text-white">
            <span className="m-0 flex size-8 items-center justify-center rounded-[36px] bg-white text-black">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" d="M7.829 16.171a20.9 20.9 0 0 1-4.846-7.614c-.573-1.564-.048-3.282 1.13-4.46l.729-.728a2.11 2.11 0 0 1 2.987 0l1.707 1.707a2.11 2.11 0 0 1 0 2.987l-.42.42a1.81 1.81 0 0 0 0 2.56l3.84 3.841a1.81 1.81 0 0 0 2.56 0l.421-.42a2.11 2.11 0 0 1 2.987 0l1.707 1.707a2.11 2.11 0 0 1 0 2.987l-.728.728c-1.178 1.179-2.896 1.704-4.46 1.131a20.9 20.9 0 0 1-7.614-4.846Z" /></svg>
            </span>
            +91 801 013 7137
          </a>
        </div>
      </nav>
      {brochure && <Brochure onClose={() => setBrochure(false)} />}
    </>
  );
}

/** Sends one of the landing page forms; these have no consent checkbox on the live site. */
function useSend() {
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = (k: string) => String(data.get(k) ?? "").trim();
    if (!v("name") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) || !/^[0-9]{10}$/.test(v("phone").replace(/\D/g, ""))) {
      return alert("Please enter your name, a valid email and a 10-digit phone number");
    }
    data.set("form", "landing");
    setBusy(true);
    const problem = await sendForm("/api/enquiry", data);
    if (problem === null) return window.location.assign("/thankyou");
    setBusy(false);
    alert(problem);
  }
  return { busy, submit };
}

export function QuickForm({ pageurl, variant }: { pageurl: string; variant: "banner" | "popup" }) {
  const { busy, submit } = useSend();
  const banner = variant === "banner";
  const field = banner
    ? "block w-full rounded-[6px] border border-[#8d8d8d] bg-white px-[10px] py-2 text-[14px] outline-none focus:border-[#007bff]"
    : "block w-full rounded-[5px] bg-[#f3f3f3] px-[15px] py-[10px] outline-none";
  const fields = [["name", "text", "Name"], ["email", "email", "Email"], ["phone", "tel", "Phone"]];

  return (
    <form noValidate onSubmit={submit} className={`flex flex-col gap-2 ${banner ? "bg-black/33 p-[13px] backdrop-blur-[10px]" : "bg-white p-5"}`}>
      <input type="hidden" name="pageurl" value={pageurl} />
      {fields.map(([name, type, label]) => (
        <label key={name} className="m-0 block w-full">
          {!banner && <span className="mb-2 block font-[system-ui] text-[17px] font-semibold">{label}</span>}
          <input name={name} type={type} placeholder={`Your ${label}`} aria-label={label} className={field} />
        </label>
      ))}
      <label className="m-0 block w-full">
        {!banner && <span className="mb-2 block font-[system-ui] text-[17px] font-semibold">Message</span>}
        <textarea name="message" placeholder="Your Message" aria-label="Message" className={`${field} resize-none ${banner ? "h-[100px]" : "h-[60px]"}`} />
      </label>
      <button type="submit" disabled={busy} className={`w-full bg-sand disabled:opacity-60 ${banner ? "rounded-[6px] p-2 font-semibold transition-all duration-300" : "rounded-[5px] p-[13px]"}`}>
        {busy ? "Please wait..." : "Submit"}
      </button>
    </form>
  );
}

function Brochure({ onClose }: { onClose: () => void }) {
  const { busy, submit } = useSend();
  const field = "block w-full border-b border-[#ccc] text-[#606060] outline-none placeholder:text-[14px]";

  return (
    <div className="fixed inset-0 z-[9999] flex animate-[fade-in_.2s] items-center justify-center overflow-y-auto bg-black/72 p-4" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Fill The Form" className="relative w-full max-w-[500px] bg-white max-md:w-[92%]">
        <div className="relative bg-sand py-[10px] pr-5 pl-[18px] text-center">
          <h5 className="m-0 text-[1.3rem] font-semibold tracking-[.6px] text-black">Fill The Form</h5>
          <button type="button" aria-label="Close" onClick={onClose} className="absolute top-2 right-[-28px] flex size-5 items-center justify-center bg-white text-black max-md:top-[-28px] max-md:right-2">
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>
        <form noValidate onSubmit={submit} className="relative p-6">
          <input type="hidden" name="pageurl" value="https://exoticahousing.in/exotica-one32-noida/popup" />
          <input name="name" placeholder="Name*" aria-label="Name" className={`${field} mb-[30px]`} />
          <input name="phone" type="tel" placeholder="Phone Number*" aria-label="Phone Number" maxLength={10} className={`${field} mb-[30px]`} />
          <input name="email" type="email" placeholder="Email*" aria-label="Email" className={`${field} mb-[30px]`} />
          <textarea name="message" rows={2} placeholder="Message" aria-label="Message" className={`${field} mb-4 resize-none`} />
          <button type="submit" disabled={busy} className="flex size-[75px] items-center justify-center rounded-full border border-black text-[12px] tracking-[1px] uppercase transition-all duration-500 hover:bg-black hover:text-white">
            Submit
          </button>
          {busy && <div className="absolute inset-0 flex items-center justify-center bg-white/70"><Spinner /></div>}
        </form>
      </div>
    </div>
  );
}

/** Disclaimer (until accepted) and the enquiry popup that opens after 5 seconds. */
export function LandingPopups({ pageurl }: { pageurl: string }) {
  const [notice, setNotice] = useState(false);
  const [enquiry, setEnquiry] = useState(false);

  useEffect(() => {
    const first = setTimeout(() => setNotice(!document.cookie.includes("allow_disclaimer=1")), 1000);
    const second = setTimeout(() => setEnquiry(true), 5000);
    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, []);

  const agree = () => {
    document.cookie = `allow_disclaimer=1; expires=${new Date(Date.now() + 864e5).toUTCString()}; path=/`;
    setNotice(false);
  };

  return (
    <>
      {notice && <Disclaimer onAgree={agree} />}
      {enquiry && (
        <div className="fixed inset-0 z-[999] overflow-y-auto bg-black/81" data-lenis-prevent>
          <div className="flex min-h-full items-center py-6">
            <div role="dialog" aria-modal="true" aria-label="Send Your Enquiry Now" className="relative w-[30%] rounded-[10px] border border-white max-[993px]:w-[90%]">
              <div className="relative rounded-t-[8px] bg-sand px-5 py-[10px]">
                <h3 className="m-0 font-optima! text-[30px]">Send Your Enquiry Now</h3>
                <button type="button" aria-label="Close" onClick={() => setEnquiry(false)} className="absolute top-[-15px] right-[-15px] flex size-[30px] items-center justify-center rounded-[20px] bg-[#a70000] text-white">
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              </div>
              <QuickForm pageurl={`${pageurl}dpo`} variant="popup" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const places = [
  ["Airport", ["50 min.Distance from Noida International Airport", "50 min.Distance from Delhi International Airport"]],
  ["Expressway", ["1 min. Distance from Noida Expressway", "5 min. Distance from FNG Expressway", "15 min. Distance from Yamuna Expressway"]],
  ["DND-Flyway", ["10 min. Distance from DND Flyway"]],
] as const;

/** Distance cards, stacked at every width. */
export function LocationCards() {
  return (
    <div className="flex flex-col gap-[10px]">
      {places.map(([icon, lines]) => (
        <div key={icon} className="group m-0 flex w-full rounded-[20px] bg-white p-[17px] transition-all duration-500 hover:bg-black max-md:flex-col max-md:items-center max-md:justify-between max-md:p-5">
          <div className="m-0">
            {lines.map((t) => (
              <p key={t} className="mb-[6px]! text-[14px]! transition-all duration-500 group-hover:text-white">{t}</p>
            ))}
          </div>
          <div className="m-0 mt-[15px] ml-auto flex items-end max-md:mx-auto">
            <div className="flex size-20 items-center justify-center rounded-full bg-sand p-[11px]">
              <img src={`${img}/${icon}.svg`} alt="" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CallButton() {
  return (
    <a href={PHONE} aria-label="Call us" className="fixed bottom-[10px] left-[10px] z-[1] w-[45px]">
      <img src="/images/phone.png" alt="" />
    </a>
  );
}

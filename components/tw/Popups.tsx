"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import disclaimer from "@/content/disclaimer-popup.json";
import { checkLead, sendForm, type Errors } from "./forms";
import { useRecaptcha } from "./recaptcha";
import { Spinner } from "./ui";

export default function Popups({ pageurl, leadForm = true }: { pageurl: string; leadForm?: boolean }) {
  const [notice, setNotice] = useState(false);
  const [lead, setLead] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeLead = useCallback(() => setLead(false), []);

  useEffect(() => {
    const seen = document.cookie.includes("allow_disclaimer=1");
    timer.current = setTimeout(() => (seen ? setLead(true) : setNotice(true)), seen ? 3000 : 1000);
    return () => clearTimeout(timer.current);
  }, []);

  const agree = () => {
    document.cookie = `allow_disclaimer=1; expires=${new Date(Date.now() + 864e5).toUTCString()}; path=/`;
    setNotice(false);
    timer.current = setTimeout(() => setLead(true), 3000);
  };

  return (
    <>
      {notice && <Disclaimer onAgree={agree} />}
      {lead && leadForm && <LeadPopup pageurl={pageurl} onClose={closeLead} />}
    </>
  );
}

export function Disclaimer({ onAgree }: { onAgree: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-[9998] bg-black/25 backdrop-blur-[10px]" />
      <div className="fixed inset-0 z-[9999] animate-[fade-in_.2s] overflow-y-auto" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Disclaimer">
        <div className="mx-2 flex min-h-[calc(100vh-60px)] flex-col justify-center sm:mx-auto sm:my-7 sm:max-w-[650px]">
          <div className="w-full bg-white shadow-[0_0_24px_-13px_#616161]">
            <div className="bg-black py-5 pl-[30px] text-white">
              <h4 className="m-0 text-[26px] text-white">Disclaimer</h4>
            </div>
            <div
              className="mb-5 h-[330px] overflow-y-scroll [&>div]:px-[30px] [&>div]:py-6 [&_a]:font-bold [&_a]:text-black [&_p]:mb-[10px] [&_p]:font-benton [&_p]:text-[14px] [&_p]:leading-[21px]"
              dangerouslySetInnerHTML={{ __html: disclaimer.html }}
            />
            <button type="button" onClick={onAgree} className="flex w-full justify-between bg-sand px-[30px] py-[15px] font-benton text-[13px] leading-[15.6px] font-medium max-md:block max-md:px-10 max-md:text-center max-md:text-[16px]">
              <span className="m-0 block py-[2px]">I HAVE READ &amp; UNDERSTOOD THE DISCLAIMER </span>
              <span className="m-0 block py-[2px]">I Agree</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function LeadPopup({ pageurl, onClose }: { pageurl: string; onClose: () => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const captcha = useRecaptcha();

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = checkLead(data);
    if (!captcha.token()) found.captcha = "Please verify that you're not a robot";
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length) return;
    setBusy(true);
    const problem = await sendForm("/api/enquiry", data);
    if (problem === null) return window.location.assign("/thankyou");
    setBusy(false);
    setMessage(problem);
    captcha.reset();
  }

  const field = "w-full border-b border-[#ccc] pb-[6px] font-benton text-[13px] text-[#606060] outline-none transition-colors duration-300 placeholder:text-[13px] focus:border-black";
  const row = "relative mb-4 max-md:mb-[14px]";
  const error = (k: string) => errors[k] && <label className="mt-[6px] block font-benton text-[11px] text-[red]">{errors[k]}</label>;

  return (
    <div className="fixed inset-0 z-[99999] flex animate-[fade-in_.35s] items-center justify-center overflow-y-auto overscroll-contain bg-black/72 p-[15px] backdrop-blur-[4px]" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="We will answer all your questions" className="relative max-h-[90vh] w-full max-w-[390px] animate-[pop-up_.45s] overflow-y-auto rounded-2xl bg-white max-md:max-w-[340px]">
        <button type="button" aria-label="Close" onClick={onClose} className="absolute top-2 right-[10px] z-[2] flex size-7 items-center justify-center rounded-full border border-[#00000040] bg-white text-[18px] leading-none text-black transition-all duration-400 hover:bg-black hover:text-white">
          &times;
        </button>
        <div className="bg-sand pt-4 pr-[46px] pb-3 pl-[22px] max-md:pt-[14px] max-md:pr-[42px] max-md:pb-[10px] max-md:pl-[18px]">
          <h3 className="m-0 text-[21px] leading-[1.15] text-black max-md:text-[19px]">We will answer all your questions</h3>
        </div>
        <form noValidate onSubmit={submit} className="relative px-[22px] pt-[18px] pb-5 max-md:px-[18px] max-md:pt-4 max-md:pb-[18px]">
          <input type="hidden" name="pageurl" value={pageurl} />
          <div className={row}><input name="name" placeholder="Name" autoComplete="name" className={field} />{error("name")}</div>
          <div className={row}><input name="phone" placeholder="Phone Number" maxLength={10} inputMode="numeric" autoComplete="tel" className={field} />{error("phone")}</div>
          <div className={row}><input name="email" placeholder="Email" autoComplete="email" className={field} />{error("email")}</div>
          <div className={row}><textarea name="message" rows={3} placeholder="Message" className={`${field} block h-[60px] resize-none rounded-lg border px-[10px] py-2`} /></div>
          <div className={row}>
            <label className="flex cursor-pointer items-start gap-[10px]">
              <input type="checkbox" name="agreement" value="yes" className="m-0 mt-[2px] size-[13px] flex-none accent-black" />
              <span className="m-0 font-optima text-[11px] leading-[1.35] text-[#474747]">I agree to the transfer of personal data in accordance with the <a href="/privacy-policy" target="_blank" className="underline">Privacy Policy</a></span>
            </label>
            {error("agreement")}
          </div>
          <div className={row}>
            <div ref={captcha.box} className="h-[67px] origin-top-left scale-[.86] max-md:h-[62px] max-md:scale-[.8]" />
            {error("captcha")}
          </div>
          {message && <p className="mt-[-6px] mb-[14px] font-benton text-[12px] text-[red]">{message}</p>}
          <button type="submit" disabled={busy} className="block w-full rounded-[100px] border border-black bg-black px-4 py-[11px] font-benton text-[12px] tracking-[1.5px] text-white uppercase transition-all duration-500 hover:bg-white hover:text-black disabled:opacity-60">
            Submit
          </button>
          {busy && <div className="absolute inset-0 z-[5] flex items-center justify-center bg-white/70"><Spinner /></div>}
        </form>
      </div>
    </div>
  );
}

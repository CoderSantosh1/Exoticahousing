"use client";

import { useState, type FormEvent } from "react";
import { checkLead, sendForm, type Errors } from "./forms";
import { useRecaptcha } from "./recaptcha";
import { Spinner } from "./ui";

const control = "block w-full border-b border-[#ccc] text-[16px] leading-[24px] text-[#606060] outline-none placeholder:text-[14px]";
const group = "relative mb-[45px] max-md:mb-[30px]";

export default function ContactForm({ pageurl, robot = false, captcha: check = true }: { pageurl: string; robot?: boolean; captcha?: boolean }) {
  const captcha = useRecaptcha();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = checkLead(data);
    if (!check) {
      // this page has no security check
    } else if (robot) {
      if (!captcha.token()) found.captcha = "This field is required";
    } else if (!String(data.get("math_captcha") ?? "").trim()) found.math_captcha = "Please solve the security question";
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    const problem = await sendForm("/api/enquiry", data);
    if (problem === null) return window.location.assign("/thankyou");
    setBusy(false);
    captcha.reset();
    alert(problem);
  }

  const error = (k: string) => errors[k] && <label className="absolute mt-px block text-[11px] text-[red] max-md:mt-0">{errors[k]}</label>;

  return (
    <form noValidate onSubmit={submit} className="mt-[50px] max-lg:mt-5 max-md:mt-[25px]">
      <input type="hidden" name="pageurl" value={pageurl} />
      <div className="mx-[-12px] flex flex-wrap">
        <div className="m-0 w-full px-3 lg:w-1/2">
          <div className={group}><input name="name" placeholder="Name" className={control} />{error("name")}</div>
          <div className={group}><input name="phone" placeholder="Phone Number" maxLength={10} inputMode="numeric" className={control} />{error("phone")}</div>
          <div className={group}><input name="email" placeholder="Email" className={control} />{error("email")}</div>
        </div>
        <div className="m-0 w-full px-3 lg:w-1/2">
          <div className="relative">
            <div className="relative">
              <textarea name="message" rows={8} placeholder="Message" className={`${control} border p-[15px] max-md:h-20`} />
            </div>
            <div className="absolute right-[-30px] bottom-[-45px] z-[2] text-right max-lg:right-[-4px] max-lg:bottom-[-34px] max-md:right-auto max-md:bottom-[-265px]">
              <button type="submit" disabled={busy} className="relative z-[1] box-content inline-flex size-[110px] items-center justify-center rounded-[100px] border border-black bg-white text-[13px] leading-[19.5px] tracking-[1px] text-black uppercase transition-all duration-500 before:absolute before:top-1/2 before:left-1/2 before:size-0 before:rounded-[100px] before:bg-black before:transition-all before:duration-700 before:content-[''] hover:text-white hover:before:top-0 hover:before:left-0 hover:before:size-full max-lg:size-20">
                <span className="relative">Submit</span>
              </button>
            </div>
          </div>
        </div>
        <div className="m-0 w-full px-3">
          <div className="relative max-lg:mt-[30px] max-md:mt-[25px] min-[1025px]:top-[-18px] min-[1025px]:z-[1]">
            <label className="m-0 flex min-h-[21px] cursor-pointer items-center text-[14px] leading-[21px] text-black opacity-80">
              <input type="checkbox" name="agreement" value="yes" className="peer m-0 size-[13px] opacity-0" />
              <span className="relative mt-[-3px] mr-[10px] ml-0 inline-block size-4 flex-none border border-black peer-checked:after:absolute peer-checked:after:top-[1px] peer-checked:after:left-[4px] peer-checked:after:h-[10px] peer-checked:after:w-[5px] peer-checked:after:rotate-45 peer-checked:after:border-r-2 peer-checked:after:border-b-2 peer-checked:after:border-black peer-checked:after:content-['']" />
              <span className="m-0 pr-px text-[12px] leading-4 opacity-70 max-md:leading-[21px]">I agree to the transfer of personal data in accordance with the <a href="/privacy-policy" target="_blank" className="underline">Privacy Policy</a></span>
            </label>
            {error("agreement")}
          </div>
        </div>
        {!check ? null : robot ? (
          <div className="relative m-0 mt-[10px] mb-0 w-full px-3 max-md:mt-[17px]">
            <div ref={captcha.box} className="h-[78px] max-md:origin-top-left max-md:scale-80" />
            {error("captcha")}
          </div>
        ) : (
          <div className="m-0 w-full px-3 md:w-5/12">
            <div className="mt-6 max-md:relative">
              <div className={group}>
                <label htmlFor="math_captcha"><strong>Security Check:</strong> What is 17 + 9 ?</label>
                <input id="math_captcha" name="math_captcha" placeholder="Enter your answer" className={control} />
                {error("math_captcha")}
              </div>
            </div>
          </div>
        )}
      </div>
      {busy && <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 text-white"><Spinner /></div>}
    </form>
  );
}

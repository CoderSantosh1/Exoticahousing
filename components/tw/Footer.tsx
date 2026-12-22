const columns = [
  [
    { href: "/about", label: "About Us " },
    { href: "/residential", label: "Residential " },
    { href: "/exotica-one32/", label: "Commercial" },
  ],
  [
    { href: "/csr", label: "CSR " },
    { href: "/media", label: "Media " },
    { href: "/career", label: "Career" },
  ],
];

const social = [
  { href: "https://www.facebook.com/exoticahousing/", icon: "fa-facebook-f", label: "Facebook" },
  { href: "https://www.instagram.com/exoticahousing?igsh=MTJwcGJsbmVzODl4ag==", icon: "fa-instagram", label: "Instagram" },
  { href: "https://www.youtube.com/user/ExoticaHousing/videos", icon: "fa-youtube", label: "YouTube" },
  { href: "https://x.com/exoticahousing", icon: "fa-x-twitter", label: "X" },
  { href: "https://www.linkedin.com/company/exotica-housing/", icon: "fa-linkedin", label: "LinkedIn" },
];

const h3 = "text-[14px] font-bold tracking-[.8px] text-black";
const text = "font-benton text-[14px] leading-[21px] text-[#000000b3]";
const underline = "relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-500 after:content-[''] hover:after:right-0 hover:after:w-full";
/* thin rule under a block, running out to the left edge */
const rule = "after:absolute after:bottom-0 after:left-[-500%] after:h-[.5px] after:w-[610%] after:bg-rule after:content-[''] max-md:after:left-0 max-md:after:w-full max-md:after:bg-[#acaba96e]";

/** `compact` is the shorter footer the live site uses on the commercial page; `seo` is its variant on the keyword pages (darker Disclaimer link, 2026). */
export default function Footer({ compact = false, seo = false }: { compact?: boolean; seo?: boolean }) {
  return (
    <>
      <footer className="relative overflow-hidden border-t border-rule bg-sand max-md:pt-[110px]">
        <div className="wrap">
          <div className="mx-[-12px] flex flex-wrap">
            <div className="z-[1] w-full px-3 md:absolute md:right-0 md:h-full md:w-7/12 md:pr-0 max-md:pr-[14px]">
              <div className="relative h-full w-full overflow-hidden bg-sand">
                <div className="relative flex h-full w-full bg-black max-md:h-auto max-md:bg-transparent">
                  {columns.map((col, i) => (
                    <div key={i} className={`m-0 flex w-1/2 flex-col justify-center border-[#ffffff6b] px-[105px] max-[1025px]:px-[66px] max-lg:border-0 max-lg:px-[30px] max-md:w-[45%] max-md:pr-3 max-md:pl-0 ${i === 0 ? "border-r-[.5px]" : ""}`}>
                      <div className="max-md:m-0">
                        {col.map((l) => (
                          <div key={l.href}>
                            <a
                             
                              href={l.href}
                              className="relative inline-block py-[22px] text-[30px] leading-[45px] font-light tracking-[.6px] text-white transition-all duration-500 [font-family:'Freight_Big'] after:absolute after:bottom-5 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-500 after:content-[''] hover:after:right-0 hover:after:w-full max-md:py-1 max-md:text-[14px] max-md:leading-[21px] max-md:font-bold max-md:text-black max-md:after:h-0"
                            >
                              {l.label}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="m-0 w-full px-3 md:w-5/12">
              <div className="pt-[86px] pb-[42px] max-md:pt-4 max-md:pb-10">
                <div className="m-0 w-[174px] max-md:absolute max-md:top-10">
                  <a href="/"><img loading="lazy" decoding="async" src={compact ? "/images/logob.svg" : "/images/exotica-black.svg"} alt="exotica" /></a>
                </div>
                <div className="pt-[82px] max-md:pt-0">
                  <div className={`relative flex justify-between pb-10 max-md:pb-4 ${rule}`}>
                    <div className="m-0 w-1/2 max-[1025px]:w-[55%]">
                      <h3 className={h3}>Corporate Office</h3>
                      <p className={text}>H-63, Sector 63, Noida{!compact && <>, <br className="max-lg:hidden" /> Uttar Pradesh 201301</>}</p>
                    </div>
                  </div>
                  <div className={`relative flex justify-between py-10 max-md:py-4 ${rule}`}>
                    <div className="m-0 w-1/2 max-[1025px]:w-[45%] max-[1025px]:pr-3">
                      <h3 className={h3}>Phone Number</h3>
                      <a href="tel:8010137137" className={`${text} ${underline}`}>8010137137</a>
                    </div>
                    <div className="m-0 w-1/2 max-[1025px]:w-[55%]">
                      <h3 className={h3}>Email</h3>
                      <a href="mailto:info@exoticahousing.in" className={`${text} ${underline}`}>info@exoticahousing.in</a>
                    </div>
                  </div>
                  <div className="relative flex justify-between pt-10 max-lg:flex-col-reverse max-md:pt-4">
                    <div className="m-0 flex w-1/2 max-[1025px]:pr-3 max-lg:mt-[22px] max-lg:w-full lg:max-[1025px]:w-[45%]">
                      {social.slice(0, compact ? 4 : 5).map((s) => (
                        <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="group mr-2 ml-0 flex size-8 items-center rounded-full bg-white transition-all duration-400 hover:bg-black max-[1025px]:size-[30px]">
                          <i className={`fa-brands ${s.icon} text-[13px] transition-all duration-400 group-hover:text-white max-[1025px]:text-[12px]`} />
                        </a>
                      ))}
                    </div>
                    {compact ? (
                      <div className={`m-0 flex w-1/2 items-center max-lg:w-full lg:max-[1025px]:w-[55%] ${seo ? "text-[#000000b3]" : "text-[#00000030]"}`}>
                        <a href="/disclaimer" target="_blank" className={`mx-[6px] font-freight leading-[21px] ${seo ? "text-[14px]" : ""} ${underline}`}>Disclaimer</a>
                        <a href="/privacy-policy" target="_blank" className={`mx-[6px] font-freight leading-[21px] ${seo ? "text-[14px]" : ""} ${underline}`}>Privacy Policy</a>
                      </div>
                    ) : (
                      <div className="m-0 flex w-1/2 items-center max-lg:w-full lg:max-[1025px]:w-[55%]">
                        <a href="https://apps.apple.com/in/app/exotica-group/id6746064442" target="_blank" rel="noopener noreferrer" className="mx-[3px]">
                          <img loading="lazy" decoding="async" src="/images/applestore.svg" alt="apple store" />
                        </a>
                        <a href="https://play.google.com/store/apps/details?id=com.exoticaapp" target="_blank" rel="noopener noreferrer" className="mx-[3px]">
                          <img loading="lazy" decoding="async" src="/images/googleplaystore.svg" alt="google play store" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="border-t border-[#efe7e37d] bg-black pt-[9px] pb-[6px]">
        <div className="wrap flex justify-between text-[10px] leading-[15px] text-[#ffffffd9] max-md:text-center">
          {compact ? (
            <div className="m-0 w-full">Copyright {seo ? 2026 : 2025}, All Right Reserved EXOTICA.</div>
          ) : (
            <div className="flex w-full flex-wrap">
              <div className="m-0 w-full md:w-1/2">
                <a href="/disclaimer" target="_blank">Disclaimer</a> <span>|</span> <a href="/privacy-policy" target="_blank">Privacy Policy</a> <span>|</span> <a href="/sitemap">Sitemap</a>
              </div>
              <div className="m-0 w-full md:w-1/2 md:text-right">Copyright 2026, All Right Reserved EXOTICA.</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

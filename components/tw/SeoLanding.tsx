import Banner from "./Banner";
import Faq from "./Faq";
import Shell from "./Shell";
import { Reveal } from "./ui";
import pages from "@/content/seo-pages.json";

export type SeoPage = (typeof pages)[keyof typeof pages];

/* section headings on these pages (same as the Exotica one32 page) */
const big = "text-[70px] leading-none max-[993px]:text-[40px]";
const html = (h: string) => ({ __html: h });

/** Keyword landing page: banner, intro, advantages, who buys, features, CTA and FAQ. */
export default function SeoLanding({ slug, page }: { slug: string; page: SeoPage }) {
  return (
    <Shell path={`/${slug}/`} leadForm={false} compactFooter seoFooter schema={page.schema}>
      <Banner title={page.h1} desktop={page.banner} mobile="/images/mob-about%20us-banner.webp" upper />

      <section className="relative py-[70px] text-center">
        <div className="wrap">
          <Reveal as="h2" className={`mb-5 ${big}`}>{page.intro.h2}</Reveal>
          {page.intro.p.map((p) => (
            <Reveal key={p} as="p"><span dangerouslySetInnerHTML={html(p)} /></Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand py-[70px] text-center">
        <div className="wrap">
          <Reveal as="h3" className={`mb-5 ${big}`}>{page.why.h3}</Reveal>
          <div className="mt-[60px] grid grid-cols-3 gap-[30px] max-[993px]:grid-cols-1">
            {page.why.cards.map((c) => (
              <Reveal key={c.title} className="m-0">
                <div className="mb-5 w-[60px]"><img loading="lazy" decoding="async" src={`/images/service/${c.icon}`} alt="service" /></div>
                <h3 className="mb-5 text-[30px] leading-none">{c.title}</h3>
                <p dangerouslySetInnerHTML={html(c.html)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[70px]">
        <div className="wrap">
          <div className="mx-[-12px] flex flex-wrap">
            <div className="m-0 w-full px-3 md:w-1/2">
              <Reveal as="h3" className={`mb-9 ${big}`}>{page.who.h3}</Reveal>
              <Reveal as="ul">
                {page.who.items.map((t) => (
                  <li key={t} className="relative mb-5 pl-10 font-optima text-[18px] leading-[27px] text-[#474747]">
                    <span className="absolute top-0 left-0 flex size-[27px] items-center justify-center rounded-full bg-sand text-[15px]"><i className="fa-solid fa-check" aria-hidden="true" /></span>
                    <span dangerouslySetInnerHTML={html(t)} />
                  </li>
                ))}
              </Reveal>
              <Reveal as="p"><span dangerouslySetInnerHTML={html(page.who.p)} /></Reveal>
            </div>
            <div className="m-0 w-full px-3 md:w-1/2">
              <Reveal><img loading="lazy" decoding="async" src={page.who.img} alt="Listing" /></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-[70px]">
        <div className="wrap">
          <Reveal as="h3" className={`mb-9 text-center ${big}`}>{page.features.h3}</Reveal>
          <div className="grid grid-cols-3 gap-[30px] max-[993px]:grid-cols-1">
            {page.features.items.map((f) => (
              <Reveal key={f.title} className="relative m-0 mt-[35px] w-full rounded-[6px] bg-white p-[15px] text-left">
                <div className="mt-[-44px] mb-5 w-[71px] rounded-[52px] bg-white p-3 shadow-[0_0_10px_#9a9a9a]"><img loading="lazy" decoding="async" src={`/images/service/${f.icon}`} alt="icon" /></div>
                <h3 className="m-0 text-center text-[26px] leading-none">{f.title}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[70px]">
        <div className="wrap">
          <div className="flex items-center justify-between gap-[15px] rounded-lg bg-black p-[30px] max-[993px]:flex-wrap">
            <h3 className="m-0 mb-2 w-4/5 text-white max-[993px]:w-full">{page.cta}</h3>
            <div className="m-0 flex flex-1 gap-[15px]">
              <a href="/contact-us" className="w-full bg-white p-[10px] text-center text-[17px] leading-[26px] font-semibold text-black">Contact Us </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[70px]">
        <div className="wrap">
          <h3 className={`mb-9 text-center ${big}`}>{page.faq.h3}</h3>
          <Faq items={page.faq.items as [string, string][]} html />
        </div>
      </section>
    </Shell>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import ContactForm from "@/components/tw/ContactForm";
import { CallButton, LandingNav, LandingPopups, LocationCards, QuickForm } from "@/components/tw/LandingNoida";
import { Reveal } from "@/components/tw/ui";
import "../tw.css";

/** Ad landing page for Exotica One32 (own header, forms and footer, as on the live site). */
export const metadata: Metadata = {
  title: { absolute: "Exotica One32 Sector 132 Noida | Premium Office Spaces & Retail Shops" },
  description: "Explore Exotica One32 Sector 132 Noida offering premium office spaces and retail shops on Noida Expressway. Get price list, floor plans, brochure, location and investment details.",
  keywords: "Exotica One32, Exotica One32 Noida, Exotica Sector 132, Commercial Property Noida, Office Space Sector 132, Retail Shops Noida, Noida Expressway Commercial Project, Exotica Housing",
  robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  alternates: { canonical: "/exotica-one32-noida/" },
};

/* second tag container the live landing page loads, besides the site-wide one */
const GTM_ID = "GTM-WSS9CNJH";

const img = "/images/landing-img";
const PAGE = "https://exoticahousing.in/exotica-one32-noida/";

const amenities = [
  ["SUSTAINABILITY", "Sustainability & environmental features"],
  ["SMART-BUILDING-TECHNOLOGY", "Smart building technology & infrastructure"],
  ["Health-Wellness", "Health & Wellness"],
  ["LUXURY-EXPERIENCE", "Luxury & Experiences"],
  ["TRANSPORTATION-MOBILITY-SOLUTIONS", "Transportation & mobility solutions"],
];

const nearby: [string, string, string[]][] = [
  ["offices", "Offices", ["1 min from Adobe", "2 min from Largest Sify Data Center", "4 min from Microsoft", "5 min from Infosys", "8 min from Birlasoft", "9 min from TCS", "10 min from Genpact", "13 min from HCL"]],
  ["Hospitals", "Hospitals", ["6 min from Max Hospital", "9 min from Yatharth Hospital", "23 min from Apollo Hospital", "25 min from Sharda Hospital"]],
  ["Residential", "Residential", ["Affluent residential communities in the vicinity"]],
  ["Schools", "Schools", ["2 min from Genesis Global School", "2 min from Somerville International School", "5 min from Step by Step School", "5 min from JBM Global School", "5 min from Delhi Public School", "7 min from The Shri Ram Millennium School", "10 min from Pathways School", "10 min from Shiv Nadar School"]],
  ["University", "university", ["10 min from Amity University", "20 min from Sharda University", "25 min from Gautam Buddha University", "Close Proximity to Shivnadar University", "Close Proximity to Bennett University", "Close Proximity to GD Goenka"]],
];

const h2 = "title";
const pad = "pt-20 max-lg:pt-10";

export default function ExoticaOne32Noida() {
  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <Script id="gtm-landing" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <LandingNav />
      <main>
        <div className="relative">
          <div className="relative after:absolute after:bottom-0 after:left-0 after:h-2/5 after:w-full after:bg-[linear-gradient(to_top,#00000052_77%,#00000000_93%)] after:content-['']">
            <img src={`${img}/exotica-one32-banner.webp`} alt="Exotica One32 Banner" fetchPriority="high" className="block h-[calc(100vh-60px)] max-md:hidden" />
            <img src={`${img}/exotica-one32-mob.webp`} alt="Exotica One32 Banner" className="hidden h-[calc(100vh-60px)] max-md:block" />
          </div>
          <div className="absolute top-1/2 left-[27px] z-[1] -translate-y-1/2 max-[993px]:top-[240px] max-[993px]:left-0 max-[993px]:w-full">
            <div className="w-[310px] overflow-hidden rounded-[11px] shadow-[0_10px_30px_rgb(0_0_0/.2)]">
              <h2 className="m-0 bg-black px-[15px] py-[7px] text-center text-[27px] text-white">Send Your Enquiry Now</h2>
              <QuickForm pageurl={`${PAGE}bannerform`} variant="banner" />
            </div>
          </div>
          <div className="absolute right-0 bottom-[70px] left-0 z-[1] w-[230px] max-[993px]:bottom-0 max-md:bottom-[50px] max-md:w-[200px]">
            <img src={`${img}/One32-Logo.svg`} alt="One32-Logo" />
          </div>
          <div className="absolute right-[15px] bottom-[15px] z-[1] max-md:hidden">
            <img src={`${img}/RERA-QR-Code-01.png`} alt="RERA QR Code" className="h-auto max-w-[130px] rounded-lg p-[5px]" />
          </div>
        </div>

        <div className="bg-black py-2 text-center text-[12px] tracking-[.5px] text-white">RERA Registration No. UPRERAPRJ731857/04/2025</div>

        <section id="overview" className={`overflow-hidden bg-sand ${pad}`}>
          <div className="wrap">
            <Reveal as="h1" className={`${h2} text-center font-medium`}><u>Exotica One32 Sector 132 Noida</u></Reveal>
            <div className="mx-[-12px] flex flex-wrap">
              <div className="m-0 w-full px-3 lg:w-5/12">
                <Reveal as="h2" className={h2}>Elevate your business with the right address.</Reveal>
              </div>
              <div className="m-0 w-full px-3 lg:w-7/12">
                <div className="mx-5 overflow-hidden max-lg:mx-0 max-lg:pb-10 max-md:pb-0">
                  <Reveal as="p"><strong>Exotica One32</strong> is a strategically located business hub in Sector 132, Noida, offering a mix of retail and office spaces. Its prime position along the Noida Expressway ensures easy accessibility and visibility for both established businesses and startups.</Reveal>
                  <Reveal as="p">Developed by Exotica , known for quality spaces, Exotica One32 combines modern design with functional infrastructure, providing a seamless environment for businesses in one of Noida’s fastest-growing sectors.</Reveal>
                </div>
              </div>
            </div>
          </div>
          <div className="wrap">
            <div className="mt-[30px] flex gap-[15px] max-[993px]:gap-2">
              {["Elevation-Evening-View", "C3-Night-Entry-View", "Night-Areial-View"].map((n) => (
                <div key={n} className="m-0 h-[280px] flex-1 overflow-hidden rounded-[10px] max-[993px]:h-[100px]">
                  <img src={`${img}/${n}.webp`} alt="Exotica One32" loading="lazy" className="h-full" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="amenities" className={`bg-sand ${pad}`}>
          <div className="wrap pb-[60px] max-lg:pb-10">
            <Reveal as="h2" className={h2}>Amenities to power performance.</Reveal>
            <Reveal as="p" className="mb-0"><strong>Exotica One32 </strong> offers an array of premium amenities designed to enhance the business experience and <br /> create a seamless, efficient environment for operations.</Reveal>
          </div>
          <div className="wrap pb-[59px] max-md:pb-10">
            <div className="flex flex-wrap gap-x-[15px] gap-y-[45px] max-[993px]:gap-[10px]">
              {amenities.map(([file, title]) => (
                <div key={file} className="w-[calc(33%-8px)] max-[993px]:w-[calc(50%-8px)]">
                  <div className="mb-[10px] h-[190px] overflow-hidden rounded-[10px] max-[993px]:h-[115px]">
                    <img src={`${img}/${file}.webp`} alt={title} loading="lazy" className="h-full" />
                  </div>
                  <h4 className="text-center font-benton! text-[18px]">{title}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="relative overflow-hidden py-[60px]">
          <div className="wrap">
            <div className="flex flex-wrap justify-center gap-[15px]">
              {nearby.map(([title, file, items]) => (
                <div key={title} className="relative m-0 w-[calc(33%-8px)] max-[993px]:w-[calc(100%-8px)]">
                  <div className="relative overflow-hidden rounded-[15px] before:absolute before:top-0 before:z-[1] before:size-full before:bg-black/62 before:content-['']">
                    <img src={`${img}/${file}.webp`} alt={title} loading="lazy" className="relative" />
                    <div className="absolute top-0 z-[2] size-full p-5">
                      <h3 className="border-b border-white/23 text-[30px] text-white">{title}</h3>
                      <ul>
                        {items.map((t) => (
                          <li key={t} className="relative mb-[10px] pl-[15px] text-white max-[993px]:mb-[5px]">
                            <i className="fa-regular fa-circle-dot absolute top-2 left-0 text-[10px]" aria-hidden="true" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section id="location" className={`bg-sand ${pad}`}>
          <div className="wrap">
            <Reveal as="h2" className={h2}>In the right place. <br /> Among the right circles.</Reveal>
            <Reveal as="p"><strong>Exotica One32</strong> boasts a prime location in Sector 132, Noida, offering unmatched connectivity <br /> and easy access to key parts of the city and beyond.</Reveal>
            <div className="overflow-hidden pt-[50px] pb-20 max-md:pt-[30px] max-md:pb-0">
              <div className="mx-[-12px] flex flex-wrap items-stretch">
                <div className="m-0 w-full min-w-0 px-3 md:w-4/12">
                  <LocationCards />
                </div>
                <div className="m-0 w-full px-3 md:w-8/12">
                  <Reveal className="relative h-full overflow-hidden rounded-[20px] bg-white px-[15px] max-lg:pl-[10px] max-md:mt-8 max-md:h-[300px] max-md:pl-0">
                    <a href="https://maps.app.goo.gl/nAiBbELXJh2y3mnQ7" target="_blank" rel="noopener noreferrer">
                      <img src={`${img}/exo-com.webp`} alt="Exotica One32 location map" loading="lazy" className="h-full object-contain!" />
                      <span className="absolute top-[25px] right-[88px] size-[45px] max-lg:right-[25px]">
                        <img src={`${img}/gps_14857397.png`} alt="Open in Google Maps" className="h-full object-contain!" />
                      </span>
                    </a>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-md:pb-10">
          <div className="wrap py-20 max-lg:py-10">
            <h2 className={`${h2} text-center`}>We will answer all<br /> your questions</h2>
            <div className="mx-[-12px] flex flex-wrap">
              <div className="w-full px-3 lg:w-10/12">
                <ContactForm pageurl={`${PAGE}contact_form`} captcha={false} />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20 hidden max-md:block">
          <div className="w-[88%] max-w-[800px] overflow-hidden rounded-[15px] border border-[#e9ecef] bg-white p-4 text-center shadow-[0_10px_30px_rgb(0_0_0/.1)]">
            <h2 className="mb-4 text-[24.6px] font-semibold text-[#343a40]">Scan the QR code to view the project details on the official RERA website.</h2>
            <img src={`${img}/RERA-QR-Code-01.png`} alt="RERA QR Code" loading="lazy" className="mt-4 h-auto max-w-[150px] rounded-lg border border-[#dee2e6] p-[5px]" />
          </div>
        </div>
      </main>

      <div className="bg-black py-4">
        <div className="wrap">
          <p className="mb-0 text-[14px] leading-[1.6] text-white"><strong>Disclaimer:</strong> Only channel partners (CPs) registered with us are authorized to sell our properties. The company holds no responsibility for any information or claims made on other websites or by individuals who are not registered CPs.</p>
        </div>
      </div>
      <div className="border-t border-[#efe7e37d] bg-black pt-[9px] pb-[6px]">
        <div className="wrap text-[10px] text-white/85 max-md:text-center">Copyright 2026, All Right Reserved EXOTICA.</div>
      </div>

      <CallButton />
      <LandingPopups pageurl={PAGE} />
    </>
  );
}

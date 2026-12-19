import Banner from "@/components/tw/Banner";
import Faq from "@/components/tw/Faq";
import Shell from "@/components/tw/Shell";
import { Reveal } from "@/components/tw/ui";
import schema from "@/content/schema-one32.json";
import "../tw.css";

export const metadata = {
  title: { absolute: "Exotica one32 | Premium Office Spaces" },
  description: "Discover options to buy office spaces in Exotica one32, Noida. Premium locations designed for modern businesses. Contact us for more details.",
  alternates: { canonical: "/exotica-one32/" },
};

const advantages = [
  ["01", "Prime CBD Location & Connectivity", "Strategically situated on the Noida Expressway in Sector 132, directly adjacent to major MNCs (Adobe, Infosys) and thriving residential hubs (Jaypee Wish Town), ensuring high footfall and seamless connectivity to Delhi-NCR and the upcoming Jewar Airport."],
  ["02", "Future-Ready Infrastructure & Design", "Exotica one32 boasts modern infrastructure, platinum LEED certification (expected), smart building management systems, high-speed elevators (11+ lifts), and flexible floor plates, creating an advanced and efficient workspace."],
  ["03", "Exceptional Investment Potential", "Benefit from robust property appreciation and attractive rental yields in Noida's rapidly growing commercial corridor. The high demand for premium office spaces in this CBD zone ensures a lucrative return on your investment."],
];

const buyers = [
  ["Leading Corporate Houses:", "Seeking a prestigious and strategically located headquarters."],
  ["IT & Tech Giants:", "Demanding smart, scalable, and collaborative workspaces with robust connectivity."],
  ["Financial Institutions & Consultancies:", "Requiring a high-visibility, high-tech address to serve a premium clientele."],
  ["High-Net-Worth Individuals (HNIs) & NRIs:", "Looking for stable, high-yield commercial assets with long-term capital appreciation."],
  ["Co-working & Flexible Office Space Providers:", "Expanding their premium offerings in a high-demand business hub."],
  ["Startups & Growing Enterprises:", "Aiming for a dynamic, inspiring, and well-connected base for their operations."],
  ["Any Business Prioritizing:", "Employee well-being, sustainability, and a commanding corporate presence."],
];

const features = [
  ["04", "Intelligent Building Management Systems (BMS)"],
  ["05", "High-Speed Fiber Optic Internet & IT Backbone"],
  ["06", "LEED/IGBC Platinum Certified Green Design"],
  ["07", "Grand Double-Height Lobbies & Concierge Services"],
  ["08", "Advanced 24/7 Security & Contactless Access"],
  ["09", "Dedicated Cooling Lines for Server Rooms"],
];

/* section headings on this page */
const big = "text-[70px] leading-none max-[993px]:text-[40px]";

export default function ExoticaOne32() {
  return (
    <Shell path="/exotica-one32" leadForm={false} compactFooter schema={schema}>
      <Banner title="Buy Office in Exotica one32 Noida" desktop="/images/service/buy-exo-office.jpg" mobile="/images/mob-about%20us-banner.webp" upper />

      <section className="relative py-[70px] text-center">
        <div className="wrap">
          <Reveal as="h2" className={`mb-5 ${big}`}>Invest in Excellence: Your Luxury Office in Exotica one32, Noida</Reveal>
          <Reveal as="p">Position your business at the pinnacle of prestige and performance by choosing to <strong>buy an office in Exotica one32 Noida</strong>. Nestled strategically on the bustling Noida Expressway, Exotica one32 is not merely a commercial complex; it is an architectural masterpiece and a visionary business ecosystem, designed for enterprises that demand nothing less than exceptional.</Reveal>
          <Reveal as="p">Exotica one32 represents the zenith of modern commercial design, seamlessly blending cutting-edge technology with opulent aesthetics. Every office space within this landmark development is crafted to inspire productivity, foster collaboration, and reflect the esteemed image of your brand. From panoramic glass facades inviting abundant natural light to intelligent space planning for optimal efficiency, these offices redefine the corporate environment.</Reveal>
          <Reveal as="p">Securing an office in Exotica one32 means more than just a physical address; it&apos;s an investment in a future-ready workspace within Noida&apos;s thriving Central Business District. Benefit from excellent connectivity, a vibrant commercial ecosystem, and a modern business environment, all backed by Exotica Group&apos;s two decades of trust and delivery excellence. Elevate your business address, elevate your success.</Reveal>
        </div>
      </section>

      <section className="bg-sand py-[70px] text-center">
        <div className="wrap">
          <Reveal as="h3" className={`mb-5 ${big}`}>Unmatched Advantages of Owning an Office in Exotica one32 Noida</Reveal>
          <div className="mt-[60px] grid grid-cols-3 gap-[30px] max-[993px]:grid-cols-1">
            {advantages.map(([icon, title, text]) => (
              <Reveal key={icon} className="m-0">
                <div className="mb-5 w-[60px]"><img src={`/images/service/${icon}.png`} alt="service" /></div>
                <h3 className="mb-5 text-[30px] leading-none">{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[70px]">
        <div className="wrap">
          <div className="mx-[-12px] flex flex-wrap">
            <div className="m-0 w-full px-3 md:w-1/2">
              <Reveal as="h3" className={`mb-9 ${big}`}>Who Should Buy an Office in Exotica one32 Noida?</Reveal>
              <Reveal as="ul">
                {buyers.map(([who, why]) => (
                  <li key={who} className="relative mb-5 pl-10 font-optima text-[18px] leading-[27px] text-[#474747]">
                    <span className="absolute top-0 left-0 flex size-[27px] items-center justify-center rounded-full bg-sand text-[15px]"><i className="fa-solid fa-check" aria-hidden="true" /></span>
                    <strong>{who}</strong> {why}
                  </li>
                ))}
              </Reveal>
              <Reveal as="p">Exotica one32 offers a tailored solution for those who envision their business at the forefront of innovation and success.</Reveal>
            </div>
            <div className="m-0 w-full px-3 md:w-1/2">
              <Reveal><img src="/images/service/buy-exo-office01.jpg" alt="Listing" /></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-[70px]">
        <div className="wrap">
          <Reveal as="h3" className={`mb-9 text-center ${big}`}>Luxury &amp; Smart Features of Exotica one32 Office Spaces</Reveal>
          <div className="grid grid-cols-3 gap-[30px] max-[993px]:grid-cols-1">
            {features.map(([icon, title]) => (
              <Reveal key={icon} className="relative m-0 mt-[35px] w-full rounded-[6px] bg-white p-[15px] text-left">
                <div className="mt-[-44px] mb-5 w-[71px] rounded-[52px] bg-white p-3 shadow-[0_0_10px_#9a9a9a]"><img src={`/images/service/${icon}.png`} alt="icon" /></div>
                <h3 className="m-0 text-center text-[26px] leading-none">{title}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[70px]">
        <div className="wrap">
          <div className="flex items-center justify-between gap-[15px] rounded-lg bg-black p-[30px] max-[993px]:flex-wrap">
            <h3 className="m-0 mb-2 w-4/5 text-white max-[993px]:w-full">Ready to Secure Your Elite Business Address in Exotica one32?</h3>
            <div className="m-0 flex flex-1 gap-[15px]">
              <a href="/contact-us" className="w-full bg-white p-[10px] text-center text-[17px] leading-[26px] font-semibold text-black">Contact Us </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[70px]">
        <div className="wrap">
          <h3 className={`mb-9 text-center ${big}`}>Frequently Asked Questions about Buying an Office in Exotica one32 Noida</h3>
          <Faq />
        </div>
      </section>
    </Shell>
  );
}

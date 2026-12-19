import Banner from "@/components/tw/Banner";
import { Albums, KeySlider } from "@/components/tw/Csr";
import LeadSection from "@/components/tw/LeadSection";
import Shell from "@/components/tw/Shell";
import { Reveal } from "@/components/tw/ui";
import data from "@/content/csr-data.json";
import "../tw.css";

export const metadata = {
  title: "Exotica Housing CSR | Community & Social Initiatives",
  description: "Discover Exotica Housing's CSR initiatives focused on education, healthcare, community development, women empowerment and environmental responsibility.",
  alternates: { canonical: "/csr" },
};

const objectives = [
  "To create a measurable, lasting impact on the socio-economic well-being of local communities.",
  "To foster inclusive, community-led growth through partnerships, education, and empowerment.",
  "To build relationships rooted in trust, transparency, and mutual respect.",
];

export default function Csr() {
  return (
    <Shell path="/csr">
      <Banner title={<>CORPORATE SOCIAL<br /> RESPONSIBILITY</>} desktop="/images/web-csr-banner.webp" mobile="/images/mob-csr-banner.webp" alt="Exotica Housing CSR initiatives banner" upper col="lg:w-1/2" />

      <div className="bg-sand py-20 max-lg:py-10">
        <div className="wrap">
          <Reveal as="h2" className="title">Building with purpose.<br /> Giving back with heart.</Reveal>
          <div className="mx-[-12px] mt-[50px] flex flex-wrap max-lg:mt-0">
            <div className="m-0 w-full px-3 lg:w-7/12" />
            <div className="m-0 w-full px-3 lg:w-5/12">
              <Reveal as="p">At Exotica, we believe that true progress is not just measured in square feet, but in the smiles we inspire, the communities we uplift, and the lives we touch. Our commitment to Corporate Social Responsibility is deeply woven into our culture, where care, trust, and conscious contribution shape everything we do.</Reveal>
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-sand">
        <div className="h-full w-full">
          <img src="/images/csr-philosophy-banner.webp" alt="Exotica Housing's corporate social responsibility philosophy" className="m-0 hidden h-full md:block" />
          <img src="/images/mob-csr-philosophy-banner.webp" alt="Exotica Housing CSR philosophy banner" className="m-0 block max-md:h-[370px] md:hidden" />
          <div className="wrap absolute inset-0 m-auto h-full max-md:static">
            <Reveal as="h2" className="title absolute top-[12%] right-0 left-0 text-center text-white max-md:px-[30px]">Our CSR philosophy</Reveal>
            <div className="absolute bottom-[60px] left-[15px] w-[360px] rounded-[15px] border border-[#ffffff61] bg-[rgb(5_5_5/.37)] px-[30px] py-[15px] text-left [font-family:'HelveticaNeue'] text-[15px] leading-normal text-[#ffffffc9] backdrop-blur-[10px] max-lg:bottom-5 max-lg:w-auto max-md:static max-md:w-full max-md:rounded-t-none max-md:bg-sand max-md:px-0 max-md:pt-[30px] max-md:pb-0 max-md:text-[#000000c9]">
              Fostering a culture of empathy, accountability, and continuous learning, Exotica’s CSR policy reflects our belief in creating shared value, uplifting the underserved, and making a meaningful change across society.
            </div>
          </div>
        </div>
      </div>

      <div className="bg-sand py-20 max-lg:py-10">
        <div className="wrap">
          <Reveal as="h2" className="title">Our objectives</Reveal>
          <div className="mx-[-12px] mt-[50px] flex flex-wrap max-lg:mb-[-20px] max-md:mt-[30px]">
            {objectives.map((text, i) => (
              <div key={i} className="m-0 w-full px-3 max-lg:mb-5 lg:w-4/12">
                <Reveal className="group rounded-[20px] bg-white px-10 py-[30px] transition-all duration-500 hover:bg-black">
                  <p className="group-hover:text-white">{text}</p>
                  <div className="mt-5 mr-0 mb-0 ml-auto flex size-[90px] items-center justify-center rounded-full bg-sand p-[15px] max-lg:size-[60px] max-md:size-[70px]">
                    <img src={`/images/iconpr${i + 1}.png`} alt="" className="h-auto max-h-full w-auto max-w-full object-contain" />
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-sand pb-20 max-lg:pb-10">
        <div className="wrap">
          <h2 className="title">Key areas of impact</h2>
          <KeySlider items={data.areas} />
        </div>
      </div>

      <div className="bg-sand pb-20 max-lg:pb-10">
        <div className="wrap">
          <h2 className="title">Implementation &amp; Partnerships</h2>
          <p>Exotica collaborates with a diverse set of partners, including government bodies, NGOS,&nbsp;academic <br /> institutions, and registered societies to bring expertise, reach, and credibility to every initiative.</p>
          <Albums albums={data.albums} />
        </div>
      </div>

      <LeadSection path="/csr" />
    </Shell>
  );
}

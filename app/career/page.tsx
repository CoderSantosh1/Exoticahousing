import Banner from "@/components/tw/Banner";
import Shell from "@/components/tw/Shell";
import { ArrowLink, Reveal } from "@/components/tw/ui";
import "../tw.css";

export const metadata = {
  title: "Exotica Housing Careers | Job Opportunities in Noida",
  description: "Explore career opportunities at Exotica Housing in Noida. Discover open positions, join our team and grow in a collaborative work environment.",
  alternates: { canonical: "/career" },
};

const offers = [
  ["what-we-offer", "Employee benefits and workplace opportunities at Exotica Housing", "What we offer", "A dynamic environment where innovation, collaboration, and growth drive meaningful careers."],
  ["Diversity-Inclusion", "Diversity and inclusion at Exotica Housing", "Diversity & Inclusion", "A workplace where diverse perspectives are valued, fostering an inclusive and empowering culture."],
  ["we-are-exotica", "People and workplace culture at Exotica Housing", "We are EXOTICA", "A company built on passion, integrity, and innovation, where our people are at the heart of everything we create."],
];
const openings = [
  ["Planning Manager", "7+ Years", "planning-manager"],
  ["Senior Architect", "12-15 Years", "senior-architect"],
  ["Guest Relation Executive", "0-3 Years", "guest-relation-executive"],
];

export default function Career() {
  return (
    <Shell path="/career">
      <Banner title="CAREERS AT EXOTICA" desktop="/images/career-banner1.webp" mobile="/images/mob-careers-banner.webp" alt="Career opportunities at Exotica Housing" upper col="lg:w-1/2" />

      <div className="overflow-hidden bg-sand pt-20 max-lg:pt-10">
        <div className="wrap">
          <div className="mx-[-12px] flex flex-wrap">
            {offers.map(([img, alt, title, text]) => (
              <div key={img} className="m-0 w-full px-3 md:w-1/2 lg:w-4/12">
                <div className="group max-lg:mb-10">
                  <div className="overflow-hidden rounded-[15px]">
                    <img src={`/images/${img}.webp`} alt={alt} className="transition-all duration-500 ease-in-out group-hover:scale-[1.3]" />
                  </div>
                  <h3 className="mt-[30px] mb-[10px] text-[24px]">{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-sand py-20 max-lg:py-10 max-md:pt-0">
        <div className="wrap">
          <Reveal as="h2" className="title text-center">Open Positions</Reveal>
          <div className="mx-[-12px] flex flex-wrap justify-center md:pt-1">
            {openings.map(([title, experience, slug]) => (
              <div key={slug} className="m-0 w-full px-3 max-md:mb-5 md:mt-6 md:w-4/12">
                <div className="flex h-full flex-col rounded-[8px] border border-[#e9ecef] bg-white p-8 text-center transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_8px_25px_rgb(0_0_0/.1)] max-md:px-4 max-md:py-6">
                  <div className="flex w-full grow flex-col">
                    <h5 className="mb-0 text-[32px] font-semibold text-[#212529]">{title}</h5>
                    <div className="my-5 flex grow flex-col flex-wrap items-center justify-center gap-[10px] text-[16px] text-[#495057] max-md:gap-[15px]">
                      <span className="m-0 flex items-center"><strong className="m-0"><i className="fas fa-briefcase mr-2 text-[#030202]" />Job Type:</strong>&nbsp;Full-time</span>
                      <span className="m-0 flex items-center"><strong className="m-0"><i className="fas fa-chart-line mr-2 text-[#030202]" />Experience:</strong>&nbsp;{experience}</span>
                    </div>
                    <div className="max-md:text-center">
                      <ArrowLink href={`/job-detail?job=${slug}`} newTab>View More</ArrowLink>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

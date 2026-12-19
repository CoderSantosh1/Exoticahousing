import Banner from "@/components/tw/Banner";
import ContactForm from "@/components/tw/ContactForm";
import Journey from "@/components/tw/Journey";
import Purpose from "@/components/tw/Purpose";
import Shell from "@/components/tw/Shell";
import { ArrowLink, Reveal } from "@/components/tw/ui";
import schema from "@/content/schema-about.json";
import "../tw.css";

export const metadata = {
  title: "About Exotica Housing | Real Estate Developer in Delhi NCR",
  description:
    "Discover Exotica Housing, a trusted real estate developer in Delhi NCR, known for quality construction, thoughtfully designed homes and lasting value.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <Shell path="/about" schema={schema}>
      <Banner title="Where Design Meets Innovation" desktop="/images/about-banner.webp" mobile="/images/mob-about%20us-banner.webp" alt="About Exotica Housing and its real estate developments" upper />

      <div className="bg-sand py-20 max-lg:py-10">
        <div className="wrap">
          <Reveal as="h2" className="title">
            A vision. A commitment. <br /> A legacy in the making.
          </Reveal>
          <div className="mx-[-12px] mt-[50px] flex flex-wrap max-lg:mt-0">
            <div className="m-0 w-full px-3 lg:w-1/3" />
            <div className="m-0 w-full px-3 lg:w-1/3">
              <Reveal as="p">At Exotica, we believe a home is not just a structure; it’s a canvas where dreams take shape, families grow, and legacies are built. With each project, we’ve etched our commitment into the skyline of Delhi/NCR, becoming a name synonymous with trust, quality, and refined living.</Reveal>
            </div>
            <div className="m-0 w-full px-3 lg:w-1/3">
              <Reveal as="p">From humble beginnings to iconic landmarks, our journey has been guided by a singular belief, that excellence is not an act, but a habit. Every home we craft is a reflection of this philosophy, blending timeless design with modern sensibilities.</Reveal>
            </div>
          </div>
        </div>
      </div>

      <Purpose />

      <div className="bg-sand pb-20 max-lg:pb-10">
        <div className="wrap">
          <Reveal as="h2" className="title">Exotica&apos;s Life Journey</Reveal>
          <div className="mx-[-12px] flex flex-wrap">
            <div className="m-0 w-full px-3 lg:w-5/12">
              <Reveal as="p">A living space is never just walls and windows; it’s where dreams are nurtured, milestones celebrated, and legacies take root. Driven by design, trust, and purpose, our journey has been about creating spaces that reflect how people aspire to live and work in today’s world.</Reveal>
            </div>
          </div>
          <Journey />
        </div>
      </div>

      <div className="h-screen bg-[url(/images/awards.webp)] bg-cover bg-center bg-no-repeat py-20 max-lg:py-10 max-md:h-[400px]">
        <div className="wrap relative h-full">
          <Reveal as="h2" className="title text-white">Recognition &amp; Awards</Reveal>
          <Reveal as="p" className="text-[#ffffffc9]!">
            Every award we&apos;ve earned is a reminder of the trust our customers place in us. <br />
            These recognitions celebrate the quality we build with, the timelines we honour, and
            <br /> the experiences we strive to create in every project.
          </Reveal>
          <span className="absolute right-[15px] bottom-0 flex max-md:right-[30px]">
            <ArrowLink href="/awards" light>EXPLORE OUR AWARDS</ArrowLink>
          </span>
        </div>
      </div>

      <div className="pt-20 pb-[45px] max-lg:py-10">
        <div className="wrap max-md:pb-[90px]">
          <h2 className="title text-center">We will answer all<br /> your questions</h2>
          <div className="mx-[-12px] flex flex-wrap">
            <div className="w-full px-3 lg:w-10/12">
              <ContactForm pageurl="https://exoticahousing.in/about" robot />
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

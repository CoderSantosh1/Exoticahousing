import Banner from "@/components/tw/Banner";
import ProjectGrid from "@/components/tw/ProjectGrid";
import Shell from "@/components/tw/Shell";
import { Reveal } from "@/components/tw/ui";
import "../tw.css";

export const metadata = {
  title: "Residential Projects in Noida & NCR | Exotica Housing",
  description: "Explore Exotica Housing residential projects in Noida and NCR, including Dreamville, Fresco, Elegance, Eastern Court and East Square.",
  alternates: { canonical: "/residential" },
};

export default function Residential() {
  return (
    <Shell path="/residential">
      <Banner title="Where Everyday Living Meets the Extraordinary" video="/video/homevideo.mp4" />
      <div className="overflow-hidden py-20 max-lg:py-10 max-md:pb-[45px]">
        <div className="wrap">
          <Reveal as="h2" className="title">Here, memories find their address.</Reveal>
          <ProjectGrid />
        </div>
      </div>
    </Shell>
  );
}

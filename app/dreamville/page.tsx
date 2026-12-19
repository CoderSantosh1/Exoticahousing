import ProjectPage, { Highlights, Intro } from "@/components/tw/ProjectPage";
import Testimonial from "@/components/tw/Testimonial";
import { projectMetadata } from "@/lib/metadata";
import "../tw.css";

export const metadata = projectMetadata("dreamville");

export default function Dreamville() {
  return (
    <ProjectPage path="/dreamville" name="EXOTICA DREAMVILLE" slides={[{"desktop": "/images/dreamville/banner.webp", "mobile": "/images/dreamville/mobile-banner.webp", "alt": "Exotica Dreamville residential project mobile banner, Noida Extension"}, {"desktop": "/images/dreamville/Dreamville-Elevation.webp", "mobile": "/images/dreamville/Dreamville-Elevation-mob.webp", "alt": "Elevation view of Exotica Dreamville apartment towers, Noida Extension"}, {"desktop": "/images/dreamville/Exotica-Dreamville.webp", "mobile": "/images/dreamville/Exotica-Dreamville-mob.webp", "alt": "Exotica Dreamville residential apartments, Noida Extension, mobile banner"}]}>
      <div id="overview" className="bg-sand pt-20 max-lg:pt-10">
        <Intro wide={false} heading={<>Where everyday living <br />feels like a getaway</>} text={"Spread across 10 acres in Noida Extension, Exotica Dreamville blends luxurious living with seamless connectivity. These delivered homes are designed to elevate your everyday life with world-class amenities, open-air planning, and unbeatable access to Noida, Ghaziabad, and major highways. Here, every detail is crafted to bring peace, style, and convenience into your life."} />
      </div>
      <div id="location" className="bg-sand pt-[45px] max-md:pt-0">
        <div className="wrap">
          <h2 className="title">Key highlights</h2>
          <Highlights gap="mt-4 md:mt-6" cards={["Location: Sector 16C, Noida Extension", "Typologies: 2 BHK, 2 BHK + Study, 3 BHK, 3 BHK + Study", "Status: Delivered", "3-side open apartments for ample light & ventilation", "Amenities: Swimming pool, amphitheatre, jogging track, clubhouse, shopping area", "Excellent connectivity to major roads, hospitals & schools"]} />
        </div>
      </div>
      <Testimonial heading="Testimonial" video="https://www.youtube.com/embed/BnaXHyDwH9E" thumb="/images/dreamville/test1.png" alt="Exotica Dreamville residential project, Noida Extension" name="Vikas Kumar , T10 1802 Exotica Dreamville" />
    </ProjectPage>
  );
}

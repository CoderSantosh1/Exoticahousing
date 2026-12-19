import ProjectPage, { Highlights, Intro } from "@/components/tw/ProjectPage";
import { projectMetadata } from "@/lib/metadata";
import "../tw.css";

export const metadata = projectMetadata("exotica-eastern-court");

export default function EasternCourt() {
  return (
    <ProjectPage path="/exotica-eastern-court" name="EXOTICA EASTERN COURT" slides={[{"desktop": "/images/exotica-eastern-court/banner.webp", "mobile": "/images/exotica-eastern-court/mobile-banner.webp", "alt": "Exotica Eastern Court residential project mobile banner"}]}>
      <div className="bg-sand py-20 max-lg:py-10">
        <Intro heading={"Luxury living for the discerning few"} text={"Built for those who expect more from life, Exotica Eastern Court at Crossings Republik is a limited-edition offering of luxurious, well-ventilated apartments in a vibrant neighbourhood. Its excellent location on NH-24 combines with spacious layouts and contemporary design to offer unmatched comfort and style."}>
          <Highlights cards={["Location: Crossings Republik, Ghaziabad (NH-24)", "Typologies: 2 BHK, 3 BHK & 4 BHK", "Status: Delivered", "Lavish interiors, ample natural light, and lifestyle amenities", "Strategically located for excellent connectivity"]} />
        </Intro>
      </div>
    </ProjectPage>
  );
}

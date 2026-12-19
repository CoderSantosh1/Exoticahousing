import ProjectPage, { Highlights, Intro } from "@/components/tw/ProjectPage";
import { projectMetadata } from "@/lib/metadata";
import "../tw.css";

export const metadata = projectMetadata("exotica-elegance");

export default function Elegance() {
  return (
    <ProjectPage path="/exotica-elegance" name="EXOTICA ELEGANCE" slides={[{"desktop": "/images/exotica-elegance/banner.webp", "mobile": "/images/exotica-elegance/mobile-banner.webp", "alt": "Exotica Elegance residential project mobile banner"}]}>
      <div className="bg-sand py-20 max-lg:py-10">
        <Intro heading={"Where grace and grandeur reside"} text={"Exotica Elegance lives up to its name, a timeless blend of aesthetics, functionality, and refined living. Situated in Indirapuram’s sought-after Ahinsa Khand 2, these 2, 3, and 4 BHK residences are designed for those who seek the finer things in life, from premium fittings to a sense of elevated calm."}>
          <Highlights cards={["Location: Ahinsa Khand 2, Indirapuram, Ghaziabad", "Typologies: 2 BHK, 3 BHK & 4 BHK", "Status: Delivered", "World-class amenities and top-line specifications", "Meticulously planned and elegantly executed"]} />
        </Intro>
      </div>
    </ProjectPage>
  );
}

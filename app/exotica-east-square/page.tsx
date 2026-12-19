import ProjectPage, { Highlights, Intro } from "@/components/tw/ProjectPage";
import { projectMetadata } from "@/lib/metadata";
import "../tw.css";

export const metadata = projectMetadata("exotica-east-square");

export default function EastSquare() {
  return (
    <ProjectPage path="/exotica-east-square" name="EXOTICA EAST SQUARE">
      <div className="bg-sand py-20 max-lg:py-10">
        <Intro heading={<>A premium address in <br className="hidden md:block" /> the heart of Ghaziabad</>} text={"Crafted for those who value space and serenity, East Square in Ahinsa Khand 2 offers spacious 3 and 4 BHK homes with premium specifications. Surrounded by established infrastructure and lifestyle conveniences, this address is where refined living meets everyday comfort."}>
          <Highlights cards={["Location: Ahinsa Khand 2, Ghaziabad", "Typologies: 3 BHK & 4 BHK Apartments", "Status: Delivered", "Thoughtfully designed layouts for spacious living", "Equipped with all essential modern amenities"]} />
        </Intro>
      </div>
    </ProjectPage>
  );
}

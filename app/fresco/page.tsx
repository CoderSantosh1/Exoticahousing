import { Reveal } from "@/components/tw/ui";
import ProjectPage, { Highlights, Intro } from "@/components/tw/ProjectPage";
import Testimonial from "@/components/tw/Testimonial";
import { projectMetadata } from "@/lib/metadata";
import "../tw.css";

export const metadata = projectMetadata("fresco");

export default function Fresco() {
  return (
    <ProjectPage path="/fresco" name="EXOTICA FRESCO" slides={[{"desktop": "/images/fresco/fresco.webp", "mobile": "/images/fresco/fresco-MOB.webp", "alt": "Exotica Fresco apartments in Sector 137, Noida, mobile banner"}, {"desktop": "/images/fresco/fresco1.webp", "mobile": "/images/fresco/fresco1-MOB.webp", "alt": "Exotica Fresco residential towers, Sector 137, Noida, mobile banner"}, {"desktop": "/images/fresco/Fresco-night-view.webp", "mobile": "/images/fresco/Fresco-night-view-MOB.webp", "alt": "Night view of Exotica Fresco apartment towers, Sector 137, Noida, mobile banner"}]}>
      <div id="overview" className="bg-sand pt-20 max-lg:pt-10">
        <Intro heading={<>Nature meets sophistication <br /> on the Noida Expressway</>} text={"Nestled beside the Biodiversity Park with over 80% open spaces, Exotica Fresco offers a green escape without stepping away from the city. Located minutes from Delhi and Central Noida, it blends nature with urban indulgence through state-of-the-art recreational facilities, smart design, and connectivity to the metro corridor."} />
      </div>
      <div id="location" className="bg-sand py-20 max-lg:pb-10 max-lg:pt-10 max-md:pt-0">
        <div className="wrap">
          <h2 className="title">In the right place. <br /> Among the right circles.</h2>
          <Reveal as="p" className="max-lg:mb-0!"><strong>Exotica fresco </strong> boasts a prime location in Sector 137, Noida Expressway, offering <br /> unmatched connectivity and easy access to Noida, Ghaziabad, and key parts of the city and beyond.</Reveal>
          <Highlights cards={["Location: Sector 137, Noida Expressway", "Typologies: 2 BHK, 2 BHK + Study, 3 BHK, 3 BHK + Study, 4 BHK + Study", "Status: Delivered", "80% open space & green views", "Amenities: Gym, basketball court, card room, swimming pool, skating rink, amphitheatre, badminton court", "Close to the biodiversity park and Greater Noida metro station"]} />
        </div>
      </div>
      <Testimonial heading="Testimonials" video="https://www.youtube.com/watch?v=6LFdifUjxmU&t=2s" thumb="/images/thumb.webp" alt="Video thumbnail of Exotica Fresco residential project, Sector 137, Noida" name="Vijay Risbud Fresco K 004" />
    </ProjectPage>
  );
}

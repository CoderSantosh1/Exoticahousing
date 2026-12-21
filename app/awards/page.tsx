import AwardGrid from "@/components/tw/AwardGrid";
import Banner from "@/components/tw/Banner";
import Shell from "@/components/tw/Shell";
import awards from "@/content/awards-list.json";
import "../tw.css";

export const metadata = {
  title: "Explore Exotica Housing’s awards and recognitions celebrating its commitment to quality construction, thoughtful design, and residential development across Delhi-NCR.",
  alternates: { canonical: "/awards" },
};

export default function Awards() {
  return (
    <Shell path="/awards">
      <Banner title="Recognition & Awards" desktop="/images/award_banner.webp" mobile="/images/award_banner_mob.webp" alt="Awards and recognitions won by Exotica Housing" upper col="lg:w-8/12" />
      <div className="overflow-hidden bg-sand py-20 max-lg:py-10 max-md:pb-[45px]">
        <div className="wrap">
          <AwardGrid awards={awards} />
        </div>
      </div>
    </Shell>
  );
}

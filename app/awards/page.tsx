import AwardGrid from "@/components/tw/AwardGrid";
import Banner from "@/components/tw/Banner";
import Shell from "@/components/tw/Shell";
import awards from "@/content/awards-list.json";
import "../tw.css";

export const metadata = {
  title: "Exotica Housing Awards | Excellence in Real Estate",
  description:
    "Explore the awards and recognitions earned by Exotica Housing for excellence in real estate development, innovation, construction quality and customer trust.",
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

import Banner from "@/components/tw/Banner";
import MediaTabs from "@/components/tw/MediaTabs";
import Shell from "@/components/tw/Shell";
import media from "@/content/media-items.json";
import "../tw.css";

export const metadata = {
  title: "Exotica Housing Media | News, Events & Updates",
  description: "Explore Exotica Housing's media gallery for company news, events, activities and updates on its real estate projects and corporate initiatives.",
  alternates: { canonical: "/media" },
};

export default function Media() {
  return (
    <Shell path="/media">
      <Banner title="Media" desktop="/images/media_banner.webp" mobile="/images/media_banner_mob.webp" alt="Media coverage and news updates about Exotica Housing" upper col="lg:w-1/2" />
      <div className="overflow-hidden bg-sand py-20 max-lg:py-10 max-md:pb-[45px]">
        <div className="wrap">
          <MediaTabs {...media} />
        </div>
      </div>
    </Shell>
  );
}

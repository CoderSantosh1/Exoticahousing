import { notFound } from "next/navigation";
import Banner from "@/components/tw/Banner";
import EventGallery from "@/components/tw/EventGallery";
import Shell from "@/components/tw/Shell";
import galleries from "@/content/event-galleries.json";
import { events } from "@/lib/data/site";
import "../../tw.css";

/* only the listed ids exist, so the page may block on them */
export const instant = false;

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/events-gallery/[id]">) {
  const { id } = await params;
  const e = events.find((x) => x.id === id);
  return {
    title: e ? `${e.title} | Exotica Housing Events` : "Top builder in Sector 63 Noida - Exotica Housing",
    description: "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
    alternates: { canonical: `/events-gallery?event_category_id=${id}` },
  };
}

export default async function EventsGallery({ params }: PageProps<"/events-gallery/[id]">) {
  const { id } = await params;
  const gallery = galleries[id as keyof typeof galleries];
  if (!gallery) notFound();
  return (
    <Shell path={`/events-gallery?event_category_id=${id}`}>
      <Banner title={gallery.title} desktop="/images/media_banner.webp" mobile="/images/media_banner_mob.webp" alt="Exotica Housing media and events gallery banner" upper col="lg:w-1/2" />
      <div className="overflow-hidden bg-sand py-20 max-lg:py-10 max-md:pb-[45px]">
        <div className="wrap">
          <EventGallery photos={gallery.photos} />
        </div>
      </div>
    </Shell>
  );
}

import { notFound } from "next/navigation";
import Banner from "@/components/tw/Banner";
import CareerForm from "@/components/tw/CareerForm";
import Shell from "@/components/tw/Shell";
import { Reveal } from "@/components/tw/ui";
import details from "@/content/job-details.json";
import { jobs } from "@/lib/data/jobs";
import "../../tw.css";

/* only the listed ids exist, so the page may block on them */
export const instant = false;

export function generateStaticParams() {
  return jobs.map((j) => ({ job: j.slug }));
}

export async function generateMetadata({ params }: PageProps<"/job-detail/[job]">) {
  const { job } = await params;
  const j = jobs.find((x) => x.slug === job);
  return {
    title: j ? `${j.title} | Careers at Exotica Housing` : "Top builder in Sector 63 Noida - Exotica Housing",
    description: "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
    alternates: { canonical: `/job-detail?job=${job}` },
  };
}

const content = [
  "[&_h2]:mb-5 [&_h2]:border-b [&_h2]:border-[#0000003d] [&_h2]:pb-[.6rem] [&_h2]:text-[26px] [&_h2]:font-semibold [&_h2]:text-[#212529]",
  "[&_h3]:mt-8 [&_h3]:mb-5 [&_h3]:border-b [&_h3]:border-[#0000003d] [&_h3]:pb-[.6rem] [&_h3]:text-[26px] [&_h3]:font-semibold [&_h3]:text-[#212529]",
  "[&_ul]:mb-4 [&_li]:relative [&_li]:mb-[10px] [&_li]:pl-[25px] [&_li]:font-optima [&_li]:text-[18px] [&_li]:text-[#474747]",
  "[&_li]:before:absolute [&_li]:before:top-[2px] [&_li]:before:left-0 [&_li]:before:font-black [&_li]:before:text-black [&_li]:before:content-['\\f061'] [&_li]:before:[font-family:'Font_Awesome_5_Free']",
].join(" ");

const fact = "mb-3! max-md:flex max-md:items-start";
const icon = "mr-2 inline-block w-5 text-center text-black";

export default async function JobDetail({ params }: PageProps<"/job-detail/[job]">) {
  const { job } = await params;
  const j = details[job as keyof typeof details];
  if (!j) notFound();
  return (
    <Shell path={`/job-detail?job=${job}`}>
      <Banner title={j.title} desktop="/images/career-banner1.webp" mobile="/images/mob-careers-banner.webp" alt="Careers at Exotica Housing banner, join our real estate team in Noida" upper col="lg:w-8/12" />

      <div className="bg-sand py-20 max-lg:py-10">
        <div className="wrap">
          <div className="mx-[-12px] flex flex-wrap">
            <div className={`m-0 w-full px-3 md:pr-12 lg:w-7/12 ${content}`} dangerouslySetInnerHTML={{ __html: j.html }} />
            <div className="m-0 w-full px-3 lg:w-5/12">
              <div className="max-md:mt-5 min-[991px]:sticky min-[991px]:top-[30px]">
                <div className="flex flex-col rounded-[8px] bg-white">
                  <div className="w-full p-[25px]">
                    <h3 className="text-[26px] font-semibold text-[#212529]">Job Overview</h3>
                    <hr className="my-4 border-t opacity-25" />
                    <p className={fact}><strong className="max-md:mr-[10px] max-md:flex max-md:items-center"><i className={`fas fa-map-marker-alt ${icon}`} />Location:</strong> {j.location}</p>
                    <p className={fact}><strong className="max-md:mr-[10px] max-md:flex max-md:items-center"><i className={`fas fa-briefcase ${icon}`} />Job Type:</strong> {j.type}</p>
                    <p className="mb-0! max-md:flex max-md:items-start"><strong className="max-md:mr-[10px] max-md:flex max-md:items-center"><i className={`fas fa-chart-line ${icon}`} />Experience:</strong> {j.experience}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-20 pb-[125px] max-lg:pt-10 max-lg:pb-[62px]">
        <div className="wrap max-md:pb-[107px]">
          <Reveal as="h2" className="title text-center">Start your journey with us. <br /> Shape the future with purpose.</Reveal>
          <div className="mx-[-12px] flex flex-wrap">
            <div className="w-full px-3 lg:w-10/12">
              <CareerForm job={j.job} />
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

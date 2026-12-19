import { Reveal, ScrollLine, Video } from "./ui";

/** Inner-page banner: picture or video with the page title over it. */
export default function Banner({ title, desktop, mobile, video, alt = "", upper = false, col = "lg:w-7/12" }: { title: React.ReactNode; desktop?: string; mobile?: string; video?: string; alt?: string; upper?: boolean; col?: string }) {
  return (
    <div className={`relative ${video ? "" : "after:absolute after:bottom-0 after:left-0 after:h-full after:w-full after:bg-[#00000063] after:content-['']"}`}>
      {video ? (
        <Video src={video} className="w-full object-cover max-lg:h-[500px]" />
      ) : (
        <>
          <img src={desktop} alt={alt} className="m-0 hidden md:block" />
          <img src={mobile} alt={alt} className="m-0 block md:hidden" />
        </>
      )}
      <div className="absolute inset-0 z-[1]">
        <div className="wrap h-full">
          <div className="mx-[-12px] flex h-full items-center">
            <div className={`w-full px-3 ${col}`}>
              <Reveal as="h1" className={`m-0 text-center text-[163px] leading-[.7] text-white max-md:text-[80px] ${upper ? "uppercase" : ""}`}>
                <span className="block text-[70px] leading-[1.2] max-md:text-[32px] max-md:leading-[1.3]">{title}</span>
              </Reveal>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 left-0 z-[1]">
            <ScrollLine />
          </div>
        </div>
      </div>
    </div>
  );
}

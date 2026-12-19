import { Reveal } from "./ui";

export default function Testimonial({ heading, video, thumb, alt, name }: { heading: string; video: string; thumb: string; alt: string; name: string }) {
  return (
    <div className="overflow-hidden bg-sand py-20 max-lg:py-10">
      <div className="wrap">
        <div className="mx-[-12px] flex flex-wrap">
          <div className="m-0 w-full px-3 md:w-7/12">
            <Reveal as="h2" className="title">{heading}</Reveal>
            <Reveal as="p">Discover real stories from real residents. Watch our happy homeowners share their experiences of living the Dreamville life - from seamless connectivity and peaceful surroundings to the joy of community living and modern amenities.</Reveal>
          </div>
        </div>
        <div className="pt-[50px] max-md:pt-[25px]">
          <div className="mx-[-12px] flex flex-wrap">
            <div className="m-0 w-full px-3 md:ml-auto md:w-1/2">
              <Reveal as="a" href={video} className="block">
                <div className="relative">
                  <img src={thumb} alt={alt} className="rounded-[20px]" />
                  <div className="absolute inset-0 m-auto flex size-[76px] items-center justify-center rounded-full border-[.5px] border-black after:absolute after:top-0 after:left-0 after:size-full after:rounded-full after:bg-black after:opacity-50 after:content-['']">
                    <i className="fa-solid fa-play relative z-[1] text-[30px] text-white" aria-hidden="true" />
                  </div>
                </div>
                <p className="pt-[17px] text-[20px]! tracking-[.2px]">{name}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import LeadSection from "./LeadSection";
import Shell from "./Shell";
import Slideshow, { type Slide } from "./Slideshow";
import { Reveal } from "./ui";

const card = "h-full rounded-[20px] bg-white p-6 transition-all duration-500 hover:bg-black hover:text-white";

export function Highlights({ cards, gap = "mt-6" }: { cards: string[]; gap?: string }) {
  return (
    <div className="mx-[-12px] flex flex-wrap md:mt-6">
      {cards.map((c) => (
        <div key={c} className={`m-0 w-full px-3 md:w-4/12 ${gap}`}>
          <Reveal className={card}>{c}</Reveal>
        </div>
      ))}
    </div>
  );
}

export function Intro({ heading, text, wide = true, children }: { heading: React.ReactNode; text: string; wide?: boolean; children?: React.ReactNode }) {
  return (
    <div className="wrap">
      <Reveal as="h2" className="title">{heading}</Reveal>
      <div className="pt-[15px] max-md:pt-0">
        <div className="mx-[-12px] flex flex-wrap">
          <div className={`m-0 w-full px-3 ${wide ? "lg:w-4/12" : "lg:w-5/12"}`} />
          <div className={`m-0 w-full px-3 ${wide ? "lg:w-8/12" : "lg:w-7/12"}`}>
            <Reveal as="p" className={`md:px-[15px] ${wide ? "md:pr-0!" : ""}`}>{text}</Reveal>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

/** Banner of a project page: one picture or a slideshow with the project name on it. */
export default function ProjectPage({ path, name, slides, children }: { path: string; name: string; slides?: Slide[]; children: React.ReactNode }) {
  const title = <Reveal as="h1" className={`text-[72px] text-white max-[1025px]:text-[52px] max-lg:text-[38px] max-md:text-[42px] max-md:leading-[42px] ${slides ? "" : "m-0"}`}>{name}</Reveal>;
  return (
    <Shell path={path}>
      {slides ? (
        <div className="relative after:absolute after:bottom-0 after:left-0 after:h-[40%] after:w-full after:bg-[linear-gradient(to_top,#00000052_77%,#00000000_93%)] after:content-['']">
          <Slideshow slides={slides} />
          <div className="absolute right-0 bottom-[4%] left-0 z-[1] m-auto text-center max-md:bottom-[35px]">{title}</div>
        </div>
      ) : (
        <div className="relative bg-black pt-[170px] pb-20 max-lg:pt-[150px] max-md:pt-[180px] max-md:pb-6">
          <div className="relative z-[1] m-auto text-center max-md:bottom-[35px]">{title}</div>
        </div>
      )}
      {children}
      <LeadSection path={path} />
    </Shell>
  );
}

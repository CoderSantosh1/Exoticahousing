import { Fragment } from "react";
import { ArrowLink, Reveal, Video } from "./ui";

type Card = { icon: string; value: string; title: string; text: string[]; pos: string; delay: number; steps: number[] };

const cards: Card[] = [
  { icon: "icon4", value: "20+", title: "Years of Excellence", text: ["A heritage built on trust,", " innovation, and a vision for", " better living."], pos: "left-[24%] top-[22px] max-lg:left-[10%] max-lg:top-[10px]", delay: 0, steps: [0.2, 0.3, 0.4, 0.5] },
  { icon: "icon1", value: "05", title: "Landmark & Many Other Projects Delivered", text: ["Each one is", " a testament to our promise of", " quality and finesse."], pos: "left-[3%] top-[40%] max-lg:bottom-0 max-lg:left-0 max-lg:top-auto", delay: 0.7, steps: [0.8, 0.9, 1, 1.2] },
  { icon: "icon2", value: "4000+", title: "Happy Families", text: ["filled with laughter, love,", " and legacy."], pos: "left-[74%] top-[32%] max-lg:left-auto max-lg:right-0 max-lg:top-0", delay: 1.4, steps: [1.6, 1.8, 1.9, 2] },
  { icon: "icon3", value: "08", title: "Million Sq Feet Delivered", text: ["Every unit is a new chapter", " in someone’s life story."], pos: "bottom-10 left-[46%] z-[1] max-lg:bottom-[70px] max-lg:left-auto max-lg:right-0", delay: 2.2, steps: [0, 2.4, 2.6, 2.8] },
];

/** Line breaks that only apply on laptop screens. */
const lines = (text: string[]) =>
  text.map((t, i) => (
    <Fragment key={i}>
      {i > 0 && <br className="max-lg:hidden" />}
      {t}
    </Fragment>
  ));

export default function Welcome() {
  return (
    <div className="overflow-hidden bg-sand pt-20 max-md:pb-10 max-md:pt-10">
      <div className="wrap">
        <Reveal as="h1" className="title">
          <span className="block">Welcome to the world of Exotica</span>
        </Reveal>
        <Reveal as="p" className="mb-0!">
          <span className="block">
            {lines(["With over two decades of excellence, Exotica has redefined luxury living across Delhi/NCR.", " From the very first blueprint to the final brick, our commitment has been unwavering to create homes", " that don’t just shelter, but inspire. Each of our creations is a symphony of architecture, comfort, and", " craftsmanship, designed to delight, and built to endure."])}
          </span>
        </Reveal>

        <div className="relative pb-[140px] pt-[200px] max-lg:mb-[50px] max-lg:pb-[210px] max-lg:pt-[170px] max-md:mb-[10px] max-md:pb-0 max-md:pt-6">
          <div className="rotate-45 [clip-path:ellipse(17%_61%_at_50%_50%)] max-md:[clip-path:none]">
            <Video src="/video/Circle-Video.mp4" className="w-full max-w-full -rotate-45 max-md:h-[380px] max-md:rounded-[20px] max-md:object-cover" />
          </div>
          <div className="max-md:mt-[7px] max-md:flex max-md:flex-wrap max-md:justify-between">
            {cards.map((c) => (
              <Reveal key={c.value} delay={c.delay} className={`absolute m-0 w-[260px] rounded-[20px] bg-white p-[30px] text-center max-lg:w-[230px] max-md:static max-md:my-[7px] max-md:w-full max-md:px-[15px] max-md:py-5 ${c.pos}`}>
                <div>
                  <Reveal delay={c.steps[0]} className="mb-[15px] flex size-[90px] items-center justify-center rounded-full bg-sand p-[15px] max-lg:size-[60px] max-md:size-[70px]">
                    <img src={`/images/${c.icon}.svg`} alt="" className="max-h-full max-w-full object-contain!" />
                  </Reveal>
                  <Reveal as="h3" delay={c.steps[1]} className="text-[50px]">{c.value}</Reveal>
                  <Reveal as="h5" delay={c.steps[2]}>{c.title}</Reveal>
                  <Reveal as="p" delay={c.steps[3]} className="font-benton! text-[13px]! leading-[19.5px]">{lines(c.text)}</Reveal>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="max-md:text-center">
            <ArrowLink href="/about" className="absolute! bottom-[86px] left-[74%] m-0 max-lg:bottom-0 max-lg:left-auto max-lg:right-0 max-md:relative! max-md:inline-block! max-md:pb-[3px] max-md:pt-[23px]">
              GET TO KNOW THE EXOTICA
            </ArrowLink>
          </div>
        </div>
      </div>
    </div>
  );
}

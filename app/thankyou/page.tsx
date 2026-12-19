import { ArrowLink } from "@/components/tw/ui";
import "../tw.css";

export const metadata = { title: "Thankyou | Exotica Housing", alternates: { canonical: "/thankyou" }, robots: { index: false } };

export default function Thankyou() {
  return (
    <main className="relative m-0 h-screen w-full overflow-hidden bg-[url(/images/Thank-You-Exotica.webp)] bg-cover bg-bottom bg-no-repeat [font-family:'FilsonPro-Book'] leading-normal max-md:bg-right">
      <div className="absolute inset-0 z-[2] h-full w-full bg-black/30" />
      <div className="absolute z-[3] flex h-full w-full flex-col justify-center text-center max-md:items-center max-md:justify-start">
        <div className="relative m-0 w-[60%] text-center max-md:top-[11%] max-md:w-[80%]">
          <h1 className="mb-[10px] block text-[70px] leading-[normal] font-normal text-white max-[1025px]:text-[60px] max-lg:text-[45px] max-md:text-[30px]">We will get in touch <br /> with you shortly to share <br /> further details.</h1>
          <div className="mt-[30px]">
            <ArrowLink href="/" light className="after:bg-white!">Back to Home</ArrowLink>
          </div>
        </div>
      </div>
    </main>
  );
}

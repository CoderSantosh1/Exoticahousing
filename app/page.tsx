import Banks from "@/components/tw/Banks";
import ContactForm from "@/components/tw/ContactForm";
import Footer from "@/components/tw/Footer";
import Header from "@/components/tw/Header";
import Hero from "@/components/tw/Hero";
import Popups from "@/components/tw/Popups";
import Projects from "@/components/tw/Projects";
import SmoothScroll from "@/components/tw/SmoothScroll";
import Together from "@/components/tw/Together";
import { ArrowLink, Video } from "@/components/tw/ui";
import Welcome from "@/components/tw/Welcome";
import "./tw.css";

export const metadata = {
  title: "Top builder in Sector 63 Noida - Exotica Housing",
  description:
    "We are top builder in sector 63 Noida that have provided top projects. Exotica housing is the best real estate & infrastructure company across the India.",
  keywords: ["Top Builders in Sector 63 Noida", "Top Projects in Sector 63 Noida"],
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "Top builder in Sector 63 Noida - Exotica Housing" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Exotica Housing",
  url: "https://exoticahousing.in/",
  logo: "https://exoticahousing.in/images/exotica-white.svg",
  contactPoint: { "@type": "ContactPoint", telephone: "8010137137", contactType: "customer service", areaServed: "IN", availableLanguage: "en" },
  sameAs: ["https://www.facebook.com/exoticahousing/", "https://www.instagram.com/exoticahousing?igsh=MTJwcGJsbmVzODl4ag=="],
};

export default function Home() {
  return (
    <>
      {/* icon font used by the arrows and social buttons */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Projects />

        <div className="relative h-screen before:absolute before:left-0 before:top-0 before:h-full before:w-full before:bg-[#0000003b] before:content-['']">
          <Video src="/video/Commercial.mp4" className="h-full w-full object-cover" />
          <div className="wrap absolute inset-x-0 top-0 flex h-full flex-col items-center justify-center">
            <h2 className="title text-white max-md:text-center">COMMERCIAL &amp; IT/ITES</h2>
            <ArrowLink href="/exotica-one32/" light>BOOK YOUR SPACE</ArrowLink>
            <div className="absolute bottom-[60px] right-0 w-[360px] rounded-[15px] bg-white/37 px-[30px] py-[15px] text-left text-[15px] leading-[1.5] text-white backdrop-blur-[10px] [font-family:'HelveticaNeue'] max-lg:bottom-5 max-lg:left-5 max-lg:right-5 max-lg:w-auto">
              A new chapter in commercial excellence is unfolding as Exotica’s iconic commercial destination is on the horizon. Strategically located and designed for the future, this is where aspirations will find their stage.
            </div>
          </div>
        </div>

        <Banks />
        <Together />

        <div className="py-20 max-lg:py-10">
          <div className="wrap max-lg:pb-10 max-md:pb-[107px]">
            <h2 className="title text-center">We will answer all<br /> your questions</h2>
            <div className="mx-[-12px] flex flex-wrap">
              <div className="w-full px-3 lg:w-10/12">
                <ContactForm pageurl="https://exoticahousing.in/" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Popups pageurl="https://exoticahousing.in/" />
    </>
  );
}

import Banner from "@/components/tw/Banner";
import LeadSection from "@/components/tw/LeadSection";
import Shell from "@/components/tw/Shell";
import { Reveal } from "@/components/tw/ui";
import "../tw.css";

export const metadata = {
  title: "Contact Exotica Housing | Enquire About Properties",
  description:
    "Contact Exotica Housing for residential and commercial property enquiries, project information, site visits and assistance from our real estate team.",
  alternates: { canonical: "/contact-us" },
};

const link = "relative inline text-[14px] text-black transition-all duration-[850ms] before:absolute before:right-0 before:bottom-[-2px] before:h-[.5px] before:w-0 before:bg-[#005AAA] before:transition-all before:duration-500 before:content-[''] hover:text-[#005AAA] hover:before:right-auto hover:before:left-0 hover:before:w-full";
const heading = "relative mb-5 text-[26px] capitalize after:absolute after:bottom-[-10px] after:left-1/2 after:h-[2px] after:w-[30px] after:-translate-x-1/2 after:bg-black after:content-['']";
const divider = "before:absolute before:top-1/2 before:right-[-12px] before:h-[70%] before:w-[.8px] before:-translate-y-1/2 before:bg-black before:content-[''] max-md:before:w-0";
const under = "max-lg:after:absolute max-lg:after:bottom-[-25px] max-lg:after:left-1/2 max-lg:after:h-[.8px] max-lg:after:w-[60%] max-lg:after:-translate-x-1/2 max-lg:after:bg-black max-lg:after:content-[''] max-md:after:w-full";

const offices = [
  {
    title: <>Corporate Office</>,
    address: <>H-63, Sector 63, Noida,<br className="hidden md:block" /> Uttar Pradesh 201301</>,
    links: [["tel:0120-4915555", "0120-4915555"], ["mailto:info@exoticahousing.in", "info@exoticahousing.in"], ["mailto:sales@exoticahousing.in", "sales@exoticahousing.in"]],
    box: `${divider} ${under} max-lg:mb-[50px]`,
  },
  {
    title: <>Exotica Dreamville <br />Maintenance Office</>,
    address: <>GH-01/A, Sector 16C, <br />Noida Extension</>,
    links: [["tel:0120-4525630", "0120-4525630"]],
    box: `${divider} max-lg:before:w-0 ${under} max-lg:mb-[50px]`,
  },
  {
    title: <>Exotica Fresco <br />Maintenance Office</>,
    address: <>GH05/A, Noida-Greater Noida Expressway, <br className="hidden md:block" /> Sector 137, Noida</>,
    links: [["tel:0120-7152774", "0120-7152774"]],
    box: "mb-0",
  },
];

export default function ContactUs() {
  return (
    <Shell path="/contact-us">
      <Banner title="contact Us" desktop="/images/contact.webp" mobile="/images/contact-mobile.webp" alt="Contact Exotica Housing for property enquiries and assistance" upper col="lg:w-1/2" />

      <div className="bg-sand py-20 max-lg:py-10">
        <div className="wrap">
          <div className="mx-[-12px] flex flex-wrap">
            {offices.map((o, i) => (
              <div key={i} className="m-0 w-full px-3 md:w-1/2 lg:w-4/12">
                <Reveal className={`relative text-center ${o.box}`}>
                  <h3 className={heading}>{o.title}</h3>
                  <p>{o.address}</p>
                  {o.links.map(([href, text], k) => (
                    <span key={href}>
                      {k > 0 && <br />}
                      <a href={href} className={link}>{text}</a>
                    </span>
                  ))}
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      <LeadSection path="/contact-us" heading="Leave Us a Message" padded />

      <div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d224134.3164380247!2d77.376659!3d28.626804!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce557ffebcf51%3A0xa944efa5680f2ab6!2sExotica%20Housing%20%7C%20Top%20Builders%20in%20Noida!5e0!3m2!1sen!2sus!4v1746097010079!5m2!1sen!2sus"
          title="Exotica Housing on Google Maps"
          className="mb-[-6px] h-[400px] w-full max-md:h-[220px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </Shell>
  );
}

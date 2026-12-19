import ContactForm from "./ContactForm";

/** "We will answer all your questions" block with the enquiry form. */
export default function LeadSection({ path, heading, padded = false }: { path: string; padded?: boolean; heading?: React.ReactNode }) {
  return (
    <div className="pt-20 pb-[125px] max-lg:pt-10 max-lg:pb-[85px] max-md:pb-[63px]">
      <div className={`wrap max-md:pb-[107px] ${padded ? "" : "md:px-0!"}`}>
        <h2 className="title text-center">{heading ?? <>We will answer all<br /> your questions</>}</h2>
        <div className="mx-[-12px] flex flex-wrap">
          <div className="w-full px-3 lg:w-10/12">
            <ContactForm pageurl={`https://exoticahousing.in${path}`} robot />
          </div>
        </div>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import Popups from "./Popups";
import SmoothScroll from "./SmoothScroll";

/** Header, footer, popups and icon font shared by the Tailwind pages. */
export default function Shell({ path, leadForm = true, compactFooter = false, seoFooter = false, schema = [], children }: { path: string; leadForm?: boolean; compactFooter?: boolean; seoFooter?: boolean; schema?: object[]; children: ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" />
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, "\\u003c") }} />
      ))}
      <SmoothScroll />
      <Header />
      <main>{children}</main>
      <Footer compact={compactFooter} seo={seoFooter} />
      <Popups pageurl={`https://exoticahousing.in${path}`} leadForm={leadForm} />
    </>
  );
}

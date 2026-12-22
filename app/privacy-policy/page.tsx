import Shell from "@/components/tw/Shell";
import "../tw.css";

export const metadata = {
  title: { absolute: "Privacy Policy | Exotica Housing" },
  description: "How Exotica Housing collects, uses and safeguards your information when you visit exoticahousing.in or enquire about our properties.",
  alternates: { canonical: "/privacy-policy" },
};

/* text as supplied by the company */
const sections = [
  ["1. Information We Collect", ["We may collect personal details such as your name, email address, mobile number, and location when you contact us, submit an enquiry, or request information about our residential and commercial properties."]],
  ["2. How We Use Your Information", ["Your information may be used to respond to enquiries, share property details, arrange site visits, provide project updates, improve website performance, and communicate relevant information about our services."]],
  ["3. Information Sharing and Security", ["We do not sell or rent your personal information to third parties. Information may be shared with authorized service providers or business representatives when necessary to fulfil your requests or comply with legal obligations. We take reasonable measures to protect the collected information against unauthorized access or misuse."]],
  ["4. Policy Updates and Contact", ["We may update this Privacy Policy whenever necessary. Any changes will be published on this page.", "For privacy-related questions or requests, please contact Exotica Housing through the official contact details available on our website."]],
] as const;

export default function PrivacyPolicy() {
  return (
    <Shell path="/privacy-policy">
      <div className="relative bg-sand pt-[160px] pb-20 max-lg:pt-[130px] max-lg:pb-10">
        <div className="wrap">
          <h1 className="title">Privacy Policy</h1>
          <p><strong>Last updated: December 22, 2026</strong></p>
          <p>Exotica Housing (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit exoticahousing.in or enquire about commercial and industrial real estate services with us.</p>
          {sections.map(([heading, paragraphs]) => (
            <section key={heading}>
              <h2 className="mt-10 mb-3 text-[24px]">{heading}</h2>
              {paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <p>Website: <a href="https://exoticahousing.in/" className="font-bold text-black">https://exoticahousing.in/</a></p>
        </div>
      </div>
    </Shell>
  );
}

import Shell from "@/components/tw/Shell";
import box from "@/content/disclaimer-page.json";
import "../tw.css";

export const metadata = {
  title: "Disclaimer | Exotica Housing",
  description: "Read the official Exotica Housing website disclaimer covering website information, project details, terms of use, limitations, and user responsibilities.",
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <Shell path="/disclaimer">
      <div className="relative bg-sand pt-[160px] pb-20 max-lg:pt-[130px] max-lg:pb-10">
        <div className="wrap">
          <h1 className="title">Disclaimer</h1>
          <div className="[&_a]:font-bold [&_a]:text-black" dangerouslySetInnerHTML={{ __html: box.html }} />
        </div>
      </div>
    </Shell>
  );
}

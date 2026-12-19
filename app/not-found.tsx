import Shell from "@/components/tw/Shell";
import "./tw.css";

export default function NotFound() {
  return (
    <Shell path="/" leadForm={false}>
      <div className="wrap px-[15px]! pt-[200px] pb-[120px] text-center">
        <h1 className="text-[calc(1.375rem+1.5vw)] xl:text-[40px]">This page could not be found</h1>
        <p><a href="/" className="text-[#0d6efd] underline">Back to Home</a> | <a href="/sitemap" className="text-[#0d6efd] underline">Sitemap</a></p>
      </div>
    </Shell>
  );
}

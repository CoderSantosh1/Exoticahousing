import Shell from "@/components/tw/Shell";
import "../tw.css";

export const metadata = {
  title: "Browse the Exotica Housing sitemap to find important website pages, residential projects, company information, and other resources with ease.",
  alternates: { canonical: "/sitemap" },
};

const columns: [string, string, [string, string][]][] = [
  ["About Us", "/about", [["Awards", "/awards"]]],
  ["Residential", "/residential", [["Exotica Dreamville", "/dreamville"], ["Exotica Fresco", "/fresco"], ["Exotica Elegance", "/exotica-elegance"], ["Exotica Eastern Court", "/exotica-eastern-court"], ["Exotica East Square", "/exotica-east-square"]]],
  ["Commercial", "/exotica-one32/", [["Exotica One32", "/exotica-one32/"]]],
  ["CSR", "/csr", []],
  ["Media", "/media", []],
  ["Career", "/career", []],
];

const link = "text-black transition-colors duration-300 hover:underline hover:text-[#444]";

export default function Sitemap() {
  return (
    <Shell path="/sitemap">
      <div className="relative bg-sand pt-[160px] pb-20 max-lg:pt-[130px] max-lg:pb-10">
        <div className="wrap">
          <h1 className="title mb-6! md:mb-12! md:text-center">Sitemap</h1>
          <div className="mx-[-12px] flex flex-wrap">
            {columns.map(([title, href, pages], i) => (
              <div key={title} className={`m-0 w-full px-3 md:w-2/12 ${i === columns.length - 1 ? "mb-0" : "max-lg:mb-[30px] max-md:mb-[15px]"}`}>
                <h3 className={`text-[28px] font-semibold max-lg:text-[22px] ${i === columns.length - 1 ? "mb-0" : "mb-[18px]"}`}>
                  <a href={href} className={link}>{title}</a>
                </h3>
                {pages.length > 0 && (
                  <ul className="mb-4">
                    {pages.map(([name, to]) => (
                      <li key={name} className="mb-[10px]"><a href={to} className={`${link} text-[15px]`}>{name}</a></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

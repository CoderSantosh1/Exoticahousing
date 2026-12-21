import { notFound } from "next/navigation";
import SeoLanding from "@/components/tw/SeoLanding";
import pages from "@/content/seo-pages.json";
import { seoSlugs } from "@/lib/data/seo-slugs";
import "../tw.css";

/* only the listed slugs exist, so the page may block on them */
export const instant = false;

export function generateStaticParams() {
  return seoSlugs.map((slug) => ({ slug }));
}

const find = (slug: string) => (pages as Record<string, (typeof pages)[keyof typeof pages]>)[slug];

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  return {
    title: { absolute: p.title },
    description: p.description,
    keywords: p.keywords,
    authors: [{ name: "Exotica Housing" }],
    robots: "index, follow",
    alternates: { canonical: `/${slug}/` },
    openGraph: { type: "website", url: `/${slug}/`, title: p.ogTitle, description: p.ogDescription, images: [p.ogImage] },
    twitter: { card: "summary_large_image", site: "@exoticahousing", title: p.twTitle, description: p.twDescription, images: [p.twImage] },
  };
}

export default async function SeoPageRoute({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = find(slug);
  if (!page) notFound();
  return <SeoLanding slug={slug} page={page} />;
}

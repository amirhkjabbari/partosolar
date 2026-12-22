import fs from "@/lib/fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import BlockRenderer from "@/components/blocks/BlockRenderer";

export const dynamic = "force-dynamic";
const RESERVED = ["products", "projects", "about", "contact", "epc", "3d", "admin", "manage", "api"];

export default async function GenericPage({ params }: { params: { locale: string; slug: string } }) {
  const { locale, slug } = params;
  if (RESERVED.includes(slug)) notFound();
  const file = path.join(process.cwd(), "lib", "data", slug, slug + ".md");
  if (!fs.existsSync(file)) notFound();
  const { data } = matter(fs.readFileSync(file, "utf-8"));
  const lang = locale === "fa" ? "fa" : "en";
  const blocks = Array.isArray(data.blocks) ? data.blocks : [];
  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        {blocks.length > 0 ? (
          <BlockRenderer blocks={blocks} lang={lang} />
        ) : (
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{data["title_" + lang] || data.title_en}</h1>
            {(data["subtitle_" + lang] || data.subtitle_en) && <p className="text-lg text-gray-300 mb-10">{data["subtitle_" + lang] || data.subtitle_en}</p>}
            <div dir={lang === "fa" ? "rtl" : "ltr"} className="text-right leading-8 whitespace-pre-wrap">{data["body_" + lang] || data.body_en || ""}</div>
          </div>
        )}
      </div>
    </main>
  );
}
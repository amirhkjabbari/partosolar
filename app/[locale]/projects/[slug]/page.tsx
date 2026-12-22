import fs from "@/lib/fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProjectDetail({ params }: { params: { locale: string; slug: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const file = path.join(process.cwd(), "lib", "data", "projects", params.slug + ".md");
  
  if (!fs.existsSync(file)) notFound();
  
  const { data } = matter(fs.readFileSync(file, "utf-8"));
  const tx = (v: any) => (v && typeof v === "object" ? (v[lang] || v.en) : v) || "";

  const statusColors: any = {
    "completed": "bg-green-600",
    "in-progress": "bg-yellow-600",
    "planned": "bg-blue-600",
  };
  const statusLabels: any = {
    "completed": { en: "Completed", fa: "تکمیل شده" },
    "in-progress": { en: "In Progress", fa: "در حال اجرا" },
    "planned": { en: "Planned", fa: "برنامه‌ریزی شده" },
  };

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-400">
          <Link href={"/" + params.locale + "/projects"} className="hover:text-[#f4a261]">
            {lang === "fa" ? "پروژه‌ها" : "Projects"}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white">{tx(data.name)}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Gallery */}
          <div>
            {data.images && data.images.length > 0 ? (
              <div className="space-y-4">
                <img
                  src={data.images[0].src}
                  alt={tx(data.name)}
                  className="w-full h-96 object-cover rounded-xl"
                />
                {data.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {data.images.slice(1).map((img: any, i: number) => (
                      <img
                        key={i}
                        src={img.src}
                        alt=""
                        className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80"
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-96 bg-[#1a2a44] rounded-xl flex items-center justify-center text-gray-500">
                {lang === "fa" ? "بدون تصویر" : "No Image"}
              </div>
            )}
          </div>

          {/* Project Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {data.featured && (
                <span className="px-4 py-1 bg-[#f4a261] text-black text-sm font-bold rounded-full">
                  {lang === "fa" ? "ویژه" : "Featured"}
                </span>
              )}
              <span className={"px-4 py-1 text-white text-sm font-bold rounded-full " + (statusColors[data.status] || "bg-gray-600")}>
                {statusLabels[data.status]?.[lang] || data.status}
              </span>
            </div>
            
            <h1 className="text-4xl font-bold mb-4">{tx(data.name)}</h1>
            
            {data.location && (
              <p className="text-lg text-gray-400 mb-6">📍 {tx(data.location)}</p>
            )}

            {/* Key Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-[#1a2a44] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#f4a261]">{data.year}</div>
                <div className="text-xs text-gray-400 mt-1">{lang === "fa" ? "سال" : "Year"}</div>
              </div>
              <div className="bg-[#1a2a44] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#f4a261]"><span dir="ltr">{data.capacity}</span></div>
                <div className="text-xs text-gray-400 mt-1">MW</div>
              </div>
              <div className="bg-[#1a2a44] rounded-lg p-4 text-center">
                <div className="text-sm font-bold text-[#f4a261]">{data.type || "-"}</div>
                <div className="text-xs text-gray-400 mt-1">{lang === "fa" ? "نوع" : "Type"}</div>
              </div>
            </div>

            {/* Description */}
            {data.description && (
              <div className="prose prose-invert max-w-none mb-8">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {tx(data.description)}
                </ReactMarkdown>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <Link
                href={"/" + params.locale + "/contact"}
                className="flex-1 py-3 bg-[#f4a261] text-black font-bold rounded-lg text-center hover:bg-[#e09150]"
              >
                {lang === "fa" ? "تماس با ما" : "Contact Us"}
              </Link>
              <a
                href="https://wa.me/989121234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-green-600 text-white font-bold rounded-lg text-center hover:bg-green-700"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Full Gallery */}
        {data.images && data.images.length > 1 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6 text-center">
              {lang === "fa" ? "گالری تصاویر" : "Image Gallery"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {data.images.map((img: any, i: number) => (
                <div key={i} className="relative group">
                  <img
                    src={img.src}
                    alt={img.caption || tx(data.name)}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  {img.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-sm">
                      {img.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
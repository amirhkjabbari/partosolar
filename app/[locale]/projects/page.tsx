import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { client } from "@/lib/sanity";

export const dynamic = "force-dynamic";

function mapSanity(p: any) {
  return {
    slug: p.slug?.current || p.slug,
    name: { en: p.name_en, fa: p.name_fa },
    year: p.year,
    capacity: p.capacity,
    location: p.location,
    type: p.type,
    featured: p.featured,
    images: p.image ? [{ src: p.image }] : [],
  };
}

export default async function ProjectsPage({ params }: { params: { locale: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  let projects: any[] = [];
  try {
    const sanityProjects = await client.fetch(
      `*[_type == "project"] | order(_createdAt desc) { ..., "image": image.asset->url }`
    );
    if (sanityProjects && sanityProjects.length > 0) {
      projects = sanityProjects.map(mapSanity);
    }
  } catch (e) {}
  if (projects.length === 0) {
    const dir = path.join(process.cwd(), "lib", "data", "projects");
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter((f: string) => f.endsWith(".md"));
      projects = files.map((file: string) => {
        const { data } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
        return data;
      });
    }
  }

  const tx = (v: any) => (v && typeof v === "object" ? (v[lang] || v.en) : v) || "";

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {lang === "fa" ? "پروژه‌های ما" : "Our Projects"}
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          {lang === "fa"
            ? "مجموعه‌ای از پروژه‌های خورشیدی که با افتخار اجرا کرده‌ایم"
            : "A collection of solar projects we have proudly executed"}
        </p>
        {projects.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            {lang === "fa" ? "هنوز پروژه‌ای تعریف نشده" : "No projects yet"}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p: any) => (
              <div key={p.slug} className="bg-[#1a2a44] rounded-xl overflow-hidden hover:shadow-2xl transition-shadow">
                <div className="relative">
                  {p.images && p.images[0] && (
                    <img src={p.images[0].src} alt={tx(p.name)} className="w-full h-56 object-cover" />
                  )}
                  {p.featured && (
                    <span className="absolute top-3 right-3 px-3 py-1 bg-[#f4a261] text-black text-xs font-bold rounded">
                      {lang === "fa" ? "ویژه" : "Featured"}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{tx(p.name)}</h3>
                  {p.location && (
                    <p className="text-sm text-gray-400 mb-2">📍 {tx(p.location)}</p>
                  )}
                  <div className="flex justify-between text-sm text-gray-400 mb-4">
                    <span>🗓 {p.year}</span>
                    <span>⚡ <span dir="ltr">{p.capacity}</span></span>
                  </div>
                  {p.type && (
                    <span className="inline-block px-3 py-1 bg-[#0a1628] rounded text-xs mb-4">{tx(p.type)}</span>
                  )}
                  <Link href={"/" + params.locale + "/projects/" + p.slug} className="inline-block px-4 py-2 bg-[#f4a261] text-black rounded font-semibold hover:bg-[#e09150]">
                    {lang === "fa" ? "مشاهده جزئیات" : "View Details"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

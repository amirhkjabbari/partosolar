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
    category: p.category,
    featured: p.featured,
    images: p.image ? [{ src: p.image }] : [],
    specs: p.specs || [],
  };
}

export default async function ProductsPage({ params }: { params: { locale: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  let products: any[] = [];
  try {
    const sanityProducts = await client.fetch(
      `*[_type == "product"] | order(featured desc, _createdAt desc) { ..., "image": image.asset->url }`
    );
    if (sanityProducts && sanityProducts.length > 0) {
      products = sanityProducts.map(mapSanity);
    }
  } catch (e) {}
  if (products.length === 0) {
    const dir = path.join(process.cwd(), "lib", "data", "products");
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter((f: string) => f.endsWith(".md"));
      products = files.map((file: string) => {
        const { data } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
        return data;
      });
    }
  }
  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          {lang === "fa" ? "محصولات ما" : "Our Products"}
        </h1>
        {products.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            {lang === "fa" ? "هنوز محصولی تعریف نشده" : "No products yet"}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p: any) => (
              <div key={p.slug} className="bg-[#1a2a44] rounded-xl overflow-hidden hover:shadow-2xl transition-shadow">
                {p.images && p.images[0] && (
                  <img src={p.images[0].src} alt={p.name?.[lang] || p.name?.en} className="w-full h-56 object-cover" />
                )}
                <div className="p-6">
                  {p.featured && (
                    <span className="inline-block px-3 py-1 bg-[#f4a261] text-black text-xs font-bold rounded mb-3">
                      {lang === "fa" ? "ویژه" : "Featured"}
                    </span>
                  )}
                  <h3 className="text-xl font-bold mb-2">{p.name?.[lang] || p.name?.en}</h3>
                  {p.category && <p className="text-sm text-gray-400 mb-3">{p.category}</p>}
                  {p.specs && p.specs.length > 0 && (
                    <div className="space-y-1 mb-4">
                      {p.specs.slice(0, 3).map((s: any, i: number) => (
                        <div key={i} className="text-sm">
                          <span className="text-gray-400">{s.label?.[lang] || s.label?.en || s.label}: </span>
                          <span className="font-semibold">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <Link href={"/" + params.locale + "/products/" + p.slug} className="inline-block px-4 py-2 bg-[#f4a261] text-black rounded font-semibold hover:bg-[#e09150]">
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

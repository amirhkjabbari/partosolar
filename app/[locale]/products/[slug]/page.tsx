import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { notFound } from "next/navigation";
import { client } from "@/lib/sanity";

export const dynamic = "force-dynamic";

const catFa: any = { panels: "پنل‌ها", inverters: "اینورترها", storage: "باتری و ذخیره‌ساز", electrical: "تجهیزات الکتریکی", systems: "سیستم‌ها" };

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

export default async function ProductDetailPage({ params }: { params: { locale: string; slug: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  let product: any = null;
  try {
    const sp = await client.fetch(
      `*[_type == "product" && slug.current == $slug][0] { ..., "image": image.asset->url }`,
      { slug: params.slug }
    );
    if (sp) product = mapSanity(sp);
  } catch (e) {}
  if (!product) {
    const file = path.join(process.cwd(), "lib", "data", "products", params.slug + ".md");
    if (fs.existsSync(file)) {
      const { data } = matter(fs.readFileSync(file, "utf-8"));
      product = data;
    }
  }
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href={"/" + params.locale + "/products"} className="text-[#f4a261] hover:underline mb-8 inline-block">
          {lang === "fa" ? "→ بازگشت به محصولات" : "← Back to Products"}
        </Link>
        <div className="bg-[#1a2a44] rounded-xl overflow-hidden">
          {product.images && product.images[0] && (
            <img src={product.images[0].src} alt={product.name?.[lang] || product.name?.en} className="w-full h-80 object-cover" />
          )}
          <div className="p-8">
            {product.featured && (
              <span className="inline-block px-3 py-1 bg-[#f4a261] text-black text-xs font-bold rounded mb-4">
                {lang === "fa" ? "ویژه" : "Featured"}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name?.[lang] || product.name?.en}</h1>
            {product.category && (
              <p className="text-gray-400 mb-6">
                {lang === "fa" ? "دسته‌بندی: " : "Category: "}
                {lang === "fa" ? (catFa[product.category] || product.category) : product.category}
              </p>
            )}
            {product.specs && product.specs.length > 0 && (
              <div className="border-t border-[#2a3a54] pt-6">
                <h2 className="text-xl font-bold mb-4">{lang === "fa" ? "مشخصات فنی" : "Specifications"}</h2>
                <div className="space-y-2">
                  {product.specs.map((s: any, i: number) => (
                    <div key={i} className="flex justify-between text-sm border-b border-[#2a3a54] pb-2">
                      <span className="text-gray-400">{s.label?.[lang] || s.label?.en || s.label}</span>
                      <span className="font-semibold">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <Link href={"/" + params.locale + "/contact"} className="inline-block mt-8 px-6 py-3 bg-[#f4a261] text-black rounded font-bold hover:bg-[#e09150]">
              {lang === "fa" ? "درخواست قیمت" : "Request a Quote"}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

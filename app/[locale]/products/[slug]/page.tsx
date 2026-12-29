import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { client } from "@/lib/sanity";

export const dynamic = "force-dynamic";

const catFa: any = { panels: "پنل‌ها", inverters: "اینورترها", storage: "باتری و ذخیره‌ساز", electrical: "تجهیزات الکتریکی", systems: "سیستم‌ها" };

export default async function ProductDetailPage({ params }: { params: { locale: string; slug: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  let p: any = null;
  try {
    p = await client.fetch(
      `*[_type == "product" && slug.current == "${params.slug}"][0] { ..., "image": image.asset->url, "gallery": gallery[] { "src": asset->url } }`
    );
  } catch (e) {}
  if (!p) notFound();

  const title = lang === "fa" ? (p.name_fa || p.name_en) : (p.name_en || p.name_fa);
  const desc = lang === "fa" ? p.description_fa : p.description_en;
  const images: string[] = [p.image, ...(p.gallery || []).map((g: any) => g.src)].filter(Boolean);

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <Link href={"/" + params.locale + "/products"} className="text-[#f4a261] hover:underline mb-8 inline-block">
          {lang === "fa" ? "→ بازگشت به محصولات" : "← Back to Products"}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            {images.length > 0 ? (
              <div className="space-y-4">
                <img src={images[0]} alt={title} className="w-full h-96 object-cover rounded-xl" />
                {images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {images.slice(1).map((src, i) => (
                      <img key={i} src={src} alt="" className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80" />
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

          <div>
            {p.featured && (
              <span className="inline-block px-3 py-1 bg-[#f4a261] text-black text-xs font-bold rounded mb-4">
                {lang === "fa" ? "ویژه" : "Featured"}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{title}</h1>
            {p.category && (
              <p className="text-gray-400 mb-6">
                {lang === "fa" ? "دسته‌بندی: " : "Category: "}
                {lang === "fa" ? (catFa[p.category] || p.category) : p.category}
              </p>
            )}

            {desc && (
              <div className="prose prose-invert max-w-none mb-8">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{desc}</ReactMarkdown>
              </div>
            )}

            {p.specs && p.specs.length > 0 && (
              <div className="border-t border-[#2a3a54] pt-6 mb-8">
                <h2 className="text-xl font-bold mb-4">{lang === "fa" ? "مشخصات فنی" : "Specifications"}</h2>
                <div className="space-y-2">
                  {p.specs.map((s: any, i: number) => (
                    <div key={i} className="flex justify-between text-sm border-b border-[#2a3a54] pb-2">
                      <span className="text-gray-400">{lang === "fa" ? (s.label_fa || s.label_en) : (s.label_en || s.label_fa)}</span>
                      <span className="font-semibold" dir="ltr">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Link href={"/" + params.locale + "/contact"} className="inline-block px-6 py-3 bg-[#f4a261] text-black rounded font-bold hover:bg-[#e09150]">
              {lang === "fa" ? "درخواست قیمت" : "Request a Quote"}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

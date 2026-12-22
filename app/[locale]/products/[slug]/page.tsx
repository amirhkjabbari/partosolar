import fs from "@/lib/fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProductDetail({ params }: { params: { locale: string; slug: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const file = path.join(process.cwd(), "lib", "data", "products", params.slug + ".md");
  
  if (!fs.existsSync(file)) notFound();
  
  const { data } = matter(fs.readFileSync(file, "utf-8"));
  const tx = (v: any) => (v && typeof v === "object" ? (v[lang] || v.en) : v) || "";

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-400">
          <Link href={"/" + params.locale + "/products"} className="hover:text-[#f4a261]">
            {lang === "fa" ? "محصولات" : "Products"}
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

          {/* Product Info */}
          <div>
            {data.featured && (
              <span className="inline-block px-4 py-1 bg-[#f4a261] text-black text-sm font-bold rounded-full mb-4">
                {lang === "fa" ? "ویژه" : "Featured"}
              </span>
            )}
            
            <h1 className="text-4xl font-bold mb-4">{tx(data.name)}</h1>
            
            {data.category && (
              <p className="text-lg text-gray-400 mb-6">{data.category}</p>
            )}

            {/* Description */}
            {data.description && (
              <div className="prose prose-invert max-w-none mb-8">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {tx(data.description)}
                </ReactMarkdown>
              </div>
            )}

            {/* Specifications */}
            {data.specs && data.specs.length > 0 && (
              <div className="bg-[#1a2a44] rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">
                  {lang === "fa" ? "مشخصات فنی" : "Technical Specifications"}
                </h3>
                <div className="space-y-3">
                  {data.specs.map((spec: any, i: number) => (
                    <div key={i} className="flex justify-between border-b border-gray-700 pb-2">
                      <span className="text-gray-400">{tx(spec.label)}</span>
                      <span className="font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <Link
                href={"/" + params.locale + "/contact"}
                className="flex-1 py-3 bg-[#f4a261] text-black font-bold rounded-lg text-center hover:bg-[#e09150]"
              >
                {lang === "fa" ? "درخواست قیمت" : "Request Quote"}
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

        {/* Additional Images Gallery */}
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
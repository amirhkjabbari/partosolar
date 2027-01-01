import Link from "next/link";
import { client } from "@/lib/sanity";
import { Filter, Sun, Zap, Wind, Battery, Layers, CheckCircle, Download } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  { id: "all", en: "All Products", fa: "همه محصولات", icon: Filter },
  { id: "pv_module", en: "PV Modules", fa: "ماژول خورشیدی", icon: Sun },
  { id: "solar_tracker", en: "Solar Trackers", fa: "ردیاب خورشیدی", icon: Sun },
  { id: "wind_turbine", en: "Wind Turbines", fa: "توربین بادی", icon: Wind },
  { id: "bess", en: "Energy Storage", fa: "ذخیره‌ساز انرژی", icon: Battery },
  { id: "structure", en: "Mounting Structures", fa: "سازه نصب", icon: Layers },
];

const CAT_LABEL: Record<string, { en: string; fa: string }> = {
  pv_module: { en: "PV Module", fa: "ماژول خورشیدی" },
  solar_tracker: { en: "Solar Tracker", fa: "ردیاب خورشیدی" },
  wind_turbine: { en: "Wind Turbine", fa: "توربین بادی" },
  bess: { en: "Energy Storage", fa: "ذخیره‌ساز انرژی" },
  structure: { en: "Structure", fa: "سازه" },
};

interface Product {
  _id: string;
  product_id?: string;
  category: string;
  brand?: string;
  product_name: string;
  model_code?: string;
  product_status?: string;
  summary_fa?: string;
  summary_en?: string;
  slug?: { current: string };
  image_main?: { asset?: { url?: string } };
  datasheet_pdf?: { asset?: { url?: string } };
  pv_specs?: any;
  tracker_specs?: any;
  turbine_specs?: any;
  storage_specs?: any;
  structure_specs?: any;
}

function imgUrl(asset: any, w = 600): string {
  if (!asset?.url) return "";
  return asset.url.replace("images.", "cdn.").replace("-raw-", `-w${w}-`);
}

function getHighlight(p: Product, lang: "fa" | "en"): string[] {
  const out: string[] = [];
  if (p.category === "pv_module" && p.pv_specs) {
    if (p.pv_specs.power_max) out.push(`${p.pv_specs.power_max} W`);
    if (p.pv_specs.efficiency_max) out.push(`${p.pv_specs.efficiency_max}%`);
    if (p.pv_specs.bifacial) out.push(lang === "fa" ? "دوطرفه" : "Bifacial");
  } else if (p.category === "wind_turbine" && p.turbine_specs) {
    if (p.turbine_specs.rated_power) out.push(`${p.turbine_specs.rated_power} MW`);
    if (p.turbine_specs.rotor_diameter) out.push(`Ø${p.turbine_specs.rotor_diameter} m`);
  } else if (p.category === "bess" && p.storage_specs) {
    if (p.storage_specs.energy_nominal) out.push(`${p.storage_specs.energy_nominal} kWh`);
    if (p.storage_specs.chemistry) out.push(p.storage_specs.chemistry);
  } else if (p.category === "solar_tracker" && p.tracker_specs) {
    if (p.tracker_specs.modules_max) out.push(`${p.tracker_specs.modules_max} ${lang === "fa" ? "ماژول" : "modules"}`);
    if (p.tracker_specs.tracker_type) out.push(p.tracker_specs.tracker_type);
  } else if (p.category === "structure" && p.structure_specs) {
    if (p.structure_specs.wind_load_ms) out.push(`${p.structure_specs.wind_load_ms} m/s`);
    if (p.structure_specs.warranty_years) out.push(`${p.structure_specs.warranty_years} ${lang === "fa" ? "سال گارانتی" : "yr warranty"}`);
  }
  return out.slice(0, 3);
}

async function getProducts(category?: string): Promise<Product[]> {
  const filter = category && category !== "all" ? `&& category == "${category}"` : "";
  const query = `*[_type == "product" ${filter}] {
    _id, product_id, category, brand, product_name, model_code, product_status,
    summary_fa, summary_en,
    "slug": slug.current,
    image_main { asset-> { url } },
    datasheet_pdf { asset-> { url } },
    pv_specs, tracker_specs, turbine_specs, storage_specs, structure_specs
  } | order(product_name asc)`;
  try {
    return await client.fetch(query);
  } catch (e) {
    return [];
  }
}

export async function generateMetadata({ params, searchParams }: { params: { locale: string }; searchParams: { category?: string } }): Promise<Metadata> {
  const lang = params.locale === "fa" ? "fa" : "en";
  const cat = CATEGORIES.find((c) => c.id === (searchParams.category || "all"));
  const title = lang === "fa"
    ? `${cat?.fa || "محصولات"} | پارتوسولار`
    : `${cat?.en || "Products"} | PartoSolar`;
  const description = lang === "fa"
    ? "محصولات انرژی تجدیدپذیر: پنل خورشیدی، ردیاب، توربین بادی، ذخیره‌ساز و سازه — با دیتاشیت و مشخصات فنی کامل."
    : "Renewable energy products: PV modules, trackers, wind turbines, storage and mounting structures — full specs and datasheets.";
  return {
    title,
    description,
    alternates: {
      canonical: `https://partosolar.vercel.app/${params.locale}/products${searchParams.category && searchParams.category !== "all" ? `?category=${searchParams.category}` : ""}`,
      languages: { en: "https://partosolar.vercel.app/en/products", fa: "https://partosolar.vercel.app/fa/products" },
    },
    openGraph: { title, description, type: "website", locale: lang === "fa" ? "fa_IR" : "en_US", siteName: "PartoSolar" },
  };
}

export default async function ProductsPage({ params, searchParams }: { params: { locale: string }; searchParams: { category?: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const rtl = lang === "fa";
  const category = searchParams.category || "all";
  const products = await getProducts(category);

  return (
    <main className="min-h-screen bg-[#071426] text-white" dir={rtl ? "rtl" : "ltr"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Product",
                name: p.product_name,
                mpn: p.model_code || "",
                brand: { "@type": "Brand", name: p.brand || "PartoSolar" },
                category: CAT_LABEL[p.category]?.[lang] || p.category,
              },
            })),
          }),
        }}
      />

      {/* ═══ HERO ═══ */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="max-w-[800px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4a261]/30 text-[#F4a261] text-sm mb-8">
            <CheckCircle className="w-4 h-4" strokeWidth={1.5} />
            {rtl ? "تجهیزات Tier-1" : "Tier-1 Equipment"}
          </div>
          <h1 className="text-[40px] leading-[48px] font-extrabold mb-4 tracking-tight">
            {rtl ? "محصولات ما" : "Our Products"}
          </h1>
          <p className="text-[#94a3b8] text-[16px] leading-[26px] max-w-[600px] mx-auto">
            {rtl
              ? "پنل خورشیدی، ردیاب، توربین بادی، ذخیره‌ساز انرژی و سازه نصب — با دیتاشیت و مشخصات فنی کامل."
              : "PV modules, trackers, wind turbines, energy storage and mounting structures — with full datasheets and technical specs."}
          </p>
        </div>
      </section>

      {/* ═══ FILTER BAR ═══ */}
      <section className="px-6 pb-12 sticky top-20 z-40 bg-[#071426]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-[#64748b] shrink-0" />
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = category === cat.id;
              return (
                <Link
                  key={cat.id}
                  href={`/${params.locale}/products${cat.id !== "all" ? `?category=${cat.id}` : ""}`}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "bg-[#F4a261] text-[#0a1628]"
                      : "bg-[#0a1628] text-[#94a3b8] border border-white/5 hover:border-[#F4a261]/30 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  {rtl ? cat.fa : cat.en}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ GRID ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto">
          {products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[#64748b] text-lg">
                {rtl ? "محصولی در این دسته یافت نشد. ابتدا از Studio محصول اضافه کنید." : "No products found. Add products from Sanity Studio first."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => {
                const href = `/${params.locale}/products/${p.slug || p.product_id}`;
                const highlights = getHighlight(p, lang);
                const img = imgUrl(p.image_main?.asset);
                return (
                  <article
                    key={p._id}
                    className="group bg-[#0a1628] rounded-[16px] overflow-hidden border border-white/5 hover:border-[#F4a261]/20 hover:shadow-[0_8px_24px_rgba(0,0,0,.32)] hover:-translate-y-1 transition-all duration-[250ms]"
                  >
                    <Link href={href} className="block">
                      <div className="aspect-[4/3] bg-[#071426] overflow-hidden relative">
                        {img ? (
                          <img src={img} alt={p.product_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#64748b]">
                            {rtl ? "بدون تصویر" : "No Image"}
                          </div>
                        )}
                        <div className="absolute top-4 right-4 px-3 py-1 bg-[#071426]/80 backdrop-blur text-[#F4a261] text-xs font-medium rounded-full">
                          {CAT_LABEL[p.category]?.[lang] || p.category}
                        </div>
                        {p.product_status === "discontinued" && (
                          <div className="absolute top-4 left-4 px-3 py-1 bg-red-900/80 text-red-200 text-xs rounded-full">
                            {rtl ? "متوقف‌شده" : "Discontinued"}
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        {p.brand && <div className="text-[12px] text-[#F4a261] font-medium mb-1">{p.brand}</div>}
                        <h3 className="text-[20px] leading-[28px] font-bold mb-1">{p.product_name}</h3>
                        {p.model_code && (
                          <div className="text-[13px] text-[#64748b] mb-3" dir="ltr">
                            {p.model_code}
                          </div>
                        )}
                        <p className="text-[14px] text-[#94a3b8] leading-[22px] mb-4 line-clamp-2">
                          {rtl ? p.summary_fa : p.summary_en}
                        </p>
                        {highlights.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {highlights.map((h, i) => (
                              <span key={i} className="px-3 py-1 bg-[#071426] border border-white/5 rounded-full text-[12px] text-[#94a3b8]" dir="ltr">
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                          <span className="text-[13px] text-[#F4a261] font-medium">
                            {rtl ? "مشاهده جزئیات ←" : "View Details →"}
                          </span>
                          {p.datasheet_pdf?.asset?.url && (
                            <span className="flex items-center gap-1 text-[12px] text-[#64748b]">
                              <Download className="w-3.5 h-3.5" />
                              {rtl ? "دیتاشیت" : "Datasheet"}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[800px] mx-auto text-center bg-[#0a1628] rounded-[16px] p-12 border border-white/5">
          <h2 className="text-[28px] leading-[36px] font-bold mb-4">
            {rtl ? "نیاز به مشاوره فنی دارید؟" : "Need Technical Advice?"}
          </h2>
          <p className="text-[#94a3b8] text-[16px] leading-[26px] mb-8">
            {rtl
              ? "تیم مهندسی ما آماده انتخاب بهترین محصول برای پروژه شماست."
              : "Our engineering team helps you pick the right product for your project."}
          </p>
          <Link
            href={`/${params.locale}/contact`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150"
          >
            {rtl ? "تماس با ما" : "Contact Us"}
          </Link>
        </div>
      </section>
    </main>
  );
}

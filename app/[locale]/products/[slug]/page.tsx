import { notFound } from "next/navigation";
import Link from "next/link";
import { client } from "@/lib/sanity";
import { urlFor } from "@/lib/sanity/image";
import {
  ArrowRight, Download, CheckCircle, Shield, Award, FileText,
  Sun, Zap, Wind, Battery, Layers, Mail, Phone,
} from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const CAT_LABEL: Record<string, { en: string; fa: string; icon: string }> = {
  pv_module: { en: "PV Module", fa: "ماژول خورشیدی", icon: "Sun" },
  solar_tracker: { en: "Solar Tracker", fa: "ردیاب خورشیدی", icon: "Sun" },
  wind_turbine: { en: "Wind Turbine", fa: "توربین بادی", icon: "Wind" },
  bess: { en: "Energy Storage", fa: "ذخیره‌ساز انرژی", icon: "Battery" },
  structure: { en: "Structure", fa: "سازه", icon: "Layers" },
};

function imgUrl(a: any, w = 1200) {
  if (!a?.url) return "";
  return a.url.replace("images.", "cdn.").replace("-raw-", `-w${w}-`);
}

async function getProduct(slug: string) {
  const q = `*[_type=="product" && (slug.current == "${slug}" || product_id == "${slug}")][0]{
    _id, product_id, category, brand, manufacturer, product_name, model_code,
    product_status, summary_fa, summary_en, description_fa, description_en,
    applications, limitations,
    "slug": slug.current,
    image_main { asset-> { url } }, gallery[] { asset-> { url } },
    datasheet_pdf { asset-> { url } }, datasheet_version,
    certificates, warranty_product, warranty_power,
    pv_specs, tracker_specs, turbine_specs, storage_specs, structure_specs,
    seo_title, meta_description, h1
  }`;
  return await client.fetch(q);
}

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }): Promise<Metadata> {
  const p = await getProduct(params.slug);
  if (!p) return { title: "Not Found" };
  const lang = params.locale === "fa" ? "fa" : "en";
  const title = p.seo_title || `${p.product_name}${p.model_code ? ` ${p.model_code}` : ""} | PartoSolar`;
  const desc = p.meta_description || (lang === "fa" ? p.summary_fa : p.summary_en);
  return {
    title,
    description: desc,
    alternates: {
      canonical: `https://partosolar.vercel.app/${params.locale}/products/${params.slug}`,
      languages: { en: `https://partosolar.vercel.app/en/products/${params.slug}`, fa: `https://partosolar.vercel.app/fa/products/${params.slug}` },
    },
    openGraph: { title, description: desc, type: "product", locale: lang === "fa" ? "fa_IR" : "en_US", siteName: "PartoSolar" },
  };
}

export async function generateStaticParams() {
  const products = await client.fetch(`*[_type=="product" && defined(slug.current)]{"slug": slug.current}`);
  return products.map((p: any) => ({ slug: p.slug }));
}

// ═══════════════════════════════════════════════════
// جدول مشخصات فنی اختصاصی هر دسته
// ═══════════════════════════════════════════════════
function SpecsTable({ specs, lang }: { specs: any; lang: "fa" | "en" }) {
  if (!specs) return null;
  const rows: { label: string; value: string | number | boolean }[] = [];

  const push = (k: string, labelFa: string, labelEn: string, unit = "") => {
    const v = specs[k];
    if (v === undefined || v === null || v === "") return;
    const display = typeof v === "boolean" ? (v ? (lang === "fa" ? "بله" : "Yes") : (lang === "fa" ? "خیر" : "No")) : v;
    rows.push({ label: lang === "fa" ? labelFa : labelEn, value: `${display}${unit ? ` ${unit}` : ""}` });
  };

  if (specs.power_min !== undefined) {
    push("power_min", "حداقل توان", "Pmax min", "W");
    push("power_max", "حداکثر توان", "Pmax max", "W");
    push("efficiency_max", "حداکثر بازده", "Max efficiency", "%");
    push("cell_tech", "فناوری سلول", "Cell technology");
    push("cell_count", "تعداد سلول", "Cell count");
    push("half_cut", "نیم‌برش", "Half-cut");
    push("bifacial", "دوطرفه", "Bifacial");
    push("bifaciality", "ضریب دوطرفگی", "Bifaciality", "%");
    push("power_tolerance", "رواداری توان", "Power tolerance");
    push("noct", "NOCT", "NOCT", "°C");
    push("tc_pmax", "ضریب دمایی Pmax", "Temp. coeff. Pmax", "%/°C");
    push("tc_voc", "ضریب دمایی Voc", "Temp. coeff. Voc", "%/°C");
    push("tc_isc", "ضریب دمایی Isc", "Temp. coeff. Isc", "%/°C");
    push("temp_min", "حداقل دما", "Min temp", "°C");
    push("temp_max", "حداکثر دما", "Max temp", "°C");
    push("max_system_voltage", "حداکثر ولتاژ سیستم", "Max system voltage", "V");
    push("max_fuse", "حداکثر فیوز", "Max fuse", "A");
    push("length", "طول", "Length", "mm");
    push("width", "عرض", "Width", "mm");
    push("depth", "ضخامت", "Thickness", "mm");
    push("weight", "وزن", "Weight", "kg");
    push("front_glass", "شیشه جلو", "Front glass");
    push("back_glass", "شیشه پشت", "Back glass");
    push("frame", "قاب", "Frame");
    push("junction_box", "جعبه اتصال", "Junction box");
    push("cable_section", "مقطع کابل", "Cable section", "mm²");
    push("cable_length", "طول کابل", "Cable length");
    push("connector", "کانکتور", "Connector");
    push("warranty_product", "گارانتی محصول", "Product warranty", "yr");
    push("warranty_power", "گارانتی توان", "Power warranty", "yr");
    push("degradation_y1", "افت سال اول", "Year-1 degradation", "%");
    push("degradation_annual", "افت سالانه", "Annual degradation", "%");
    push("power_end", "توان تضمینی سال ۳۰", "Power at year 30", "%");
    push("modules_per_box", "تعداد در جعبه", "Per box");
    push("modules_per_container", "تعداد در کانتینر ۴۰'", "Per 40' container");
  }

  if (specs.tracker_type !== undefined) {
    push("tracker_type", "نوع ترکر", "Type");
    push("configuration", "آرایش", "Configuration");
    push("modules_max", "حداکثر ماژول", "Max modules");
    push("tracking_range", "محدوده ردیابی", "Tracking range", "°");
    push("drive", "محرک", "Drive");
    push("module_type", "نوع ماژول", "Supported modules");
    push("slope_ns", "شیب N-S", "Max N-S slope", "%");
    push("slope_ew", "شیب E-W", "Max E-W slope", "%");
    push("gcr_min", "حداقل GCR", "Min GCR", "%");
    push("wind_design", "سرعت باد طراحی", "Design wind", "m/s");
    push("material", "جنس", "Material");
    push("coating", "پوشش", "Coating");
    push("ip", "درجه حفاظت", "IP");
    push("algorithm", "الگوریتم", "Algorithm");
    push("communication", "ارتباطات", "Communication");
    push("altitude_max", "حداکثر ارتفاع", "Max altitude", "m");
    push("temp_min", "حداقل دما", "Min temp", "°C");
    push("temp_max", "حداکثر دما", "Max temp", "°C");
    push("motor_energy", "مصرف موتور", "Motor consumption", "kWh/day");
    push("warranty_structure", "گارانتی سازه", "Structure warranty", "yr");
    push("warranty_components", "گارانتی قطعات", "Component warranty", "yr");
  }

  if (specs.rated_power !== undefined) {
    push("rated_power", "توان نامی", "Rated power", "MW");
    push("design_class", "کلاس IEC", "IEC class");
    push("cut_in", "سرعت باد شروع", "Cut-in", "m/s");
    push("cut_out", "سرعت باد قطع", "Cut-out", "m/s");
    push("max_wind_10min", "حداکثر باد ۱۰ دقیقه", "Max wind 10-min", "m/s");
    push("design_life", "عمر طراحی", "Design life", "yr");
    push("operational_life", "عمر بهره‌برداری", "Operational life", "yr");
    push("altitude_max", "حداکثر ارتفاع", "Max altitude", "m");
    push("temp_min", "حداقل دما", "Min temp", "°C");
    push("temp_max", "حداکثر دما", "Max temp", "°C");
    push("sound_power", "توان صوتی", "Sound power", "dB(A)");
    push("rotor_diameter", "قطر روتور", "Rotor diameter", "m");
    push("swept_area", "سطح جاروب", "Swept area", "m²");
    push("pitch", "Pitch", "Pitch");
    push("generator", "ژنراتور", "Generator");
    push("converter", "مبدل", "Converter");
    push("gearbox", "گیربکس", "Gearbox");
    push("tower_type", "نوع برج", "Tower");
    push("hub_heights", "ارتفاع هاب", "Hub heights", "m");
  }

  if (specs.energy_nominal !== undefined) {
    push("energy_nominal", "ظرفیت اسمی", "Nominal capacity", "kWh");
    push("energy_usable", "ظرفیت قابل استفاده", "Usable capacity", "kWh");
    push("power_rated", "توان نامی", "Rated power", "kW");
    push("rte", "بازده رفت‌وبرگشت", "Round-trip efficiency", "%");
    push("dod", "عمق دشارژ", "DoD", "%");
    push("chemistry", "شیمی باتری", "Chemistry");
    push("cell_voltage", "ولتاژ سلول", "Cell voltage", "V");
    push("cell_capacity", "ظرفیت سلول", "Cell capacity", "Ah");
    push("configuration", "آرایش", "Configuration");
    push("duration_min", "حداقل مدت", "Min duration", "h");
    push("duration_max", "حداکثر مدت", "Max duration", "h");
    push("cycle_life", "عمر چرخه", "Cycle life");
    push("width", "عرض", "Width", "mm");
    push("height", "ارتفاع", "Height", "mm");
    push("depth", "عمق", "Depth", "mm");
    push("weight", "وزن", "Weight", "t");
    push("ip_container", "IP کانتینر", "IP container");
    push("ip_module", "IP ماژول", "IP module");
    push("temp_min", "حداقل دما", "Min temp", "°C");
    push("temp_max", "حداکثر دما", "Max temp", "°C");
    push("cooling", "خنک‌کاری", "Cooling");
    push("noise", "نویز", "Noise", "dB");
    push("fire_safety", "ایمنی حریق", "Fire safety");
    push("protocols", "پروتکل‌ها", "Protocols");
    push("warranty", "گارانتی", "Warranty", "yr");
  }

  if (specs.structure_level !== undefined) {
    push("structure_level", "سطح", "Level");
    push("name_fa", "نام فارسی", "Name FA");
    push("name_en", "نام انگلیسی", "Name EN");
    push("installation_location", "محل نصب", "Installation location");
    push("mounting_angle", "زاویه نصب", "Mounting angle");
    push("wind_load_ms", "بار باد", "Wind load", "m/s");
    push("snow_load_kn_m2", "بار برف", "Snow load", "kN/m²");
    push("profile_material", "جنس پروفیل", "Profile material");
    push("fastener_material", "جنس اتصالات", "Fastener material");
    push("warranty_years", "گارانتی", "Warranty", "yr");
    push("compatible_module_frame_mm", "ضخامت فریم سازگار", "Compatible frame", "mm");
    push("max_span_mm", "حداکثر دهانه", "Max span", "mm");
    push("structure_weight_kg_m2", "وزن سازه", "Weight per area", "kg/m²");
  }

  if (rows.length === 0) return null;

  return (
    <div className="bg-[#0a1628] rounded-[16px] border border-white/5 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
        <FileText className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
        <h2 className="text-[20px] font-bold">{lang === "fa" ? "مشخصات فنی" : "Technical Specifications"}</h2>
      </div>
      <div className="divide-y divide-white/5">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-2 px-6 py-3 hover:bg-white/[0.02] transition-colors">
            <span className="text-[14px] text-[#94a3b8]">{r.label}</span>
            <span className="text-[14px] text-white font-medium text-left" dir="ltr">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function ProductPage({ params }: { params: { locale: string; slug: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const rtl = lang === "fa";
  const p = await getProduct(params.slug);
  if (!p) notFound();

  const cat = CAT_LABEL[p.category] || { en: p.category, fa: p.category, icon: "Sun" };
  const img = imgUrl(p.image_main?.asset);
  const gallery = (p.gallery || []).map((g: any) => imgUrl(g.asset)).filter(Boolean);
  const pdfUrl = p.datasheet_pdf?.asset?.url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.product_name,
    mpn: p.model_code || "",
    brand: { "@type": "Brand", name: p.brand || "PartoSolar" },
    description: rtl ? p.summary_fa : p.summary_en,
    image: img ? [img] : [],
    category: cat[lang],
    additionalProperty: (p.pv_specs || p.tracker_specs || p.turbine_specs || p.storage_specs || p.structure_specs || {}) &&
      Object.entries(p.pv_specs || p.tracker_specs || p.turbine_specs || p.storage_specs || p.structure_specs || {})
        .filter(([_, v]) => v !== null && v !== undefined && v !== "")
        .map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: String(v) })),
  };

  return (
    <main className="min-h-screen bg-[#071426] text-white" dir={rtl ? "rtl" : "ltr"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ═══ BREADCRUMBS ═══ */}
      <section className="pt-28 pb-4 px-6">
        <div className="max-w-[1280px] mx-auto flex items-center gap-2 text-[13px] text-[#64748b]">
          <Link href={`/${params.locale}`} className="hover:text-[#F4a261] transition-colors">{rtl ? "خانه" : "Home"}</Link>
          <span>/</span>
          <Link href={`/${params.locale}/products`} className="hover:text-[#F4a261] transition-colors">{rtl ? "محصولات" : "Products"}</Link>
          <span>/</span>
          <span className="text-white truncate">{p.product_name}</span>
        </div>
      </section>

      {/* ═══ HERO ═══ */}
      <section className="px-6 pb-16">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            {img && (
              <div className="aspect-[4/3] bg-[#0a1628] rounded-[16px] overflow-hidden border border-white/5">
                <img src={img} alt={p.product_name} className="w-full h-full object-cover" />
              </div>
            )}
            {gallery.length > 0 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {gallery.slice(0, 4).map((g, i) => (
                  <div key={i} className="aspect-square bg-[#0a1628] rounded-[10px] overflow-hidden border border-white/5">
                    <img src={g} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4a261]/10 text-[#F4a261] text-xs font-medium mb-4">
              {cat[lang]}
            </div>
            {p.brand && <div className="text-[14px] text-[#F4a261] font-medium mb-2">{p.brand}</div>}
            <h1 className="text-[32px] leading-[40px] font-extrabold mb-3">{p.product_name}</h1>
            {p.model_code && <div className="text-[16px] text-[#64748b] mb-6" dir="ltr">{p.model_code}</div>}
            <p className="text-[16px] text-[#94a3b8] leading-[28px] mb-8">
              {rtl ? p.summary_fa : p.summary_en}
            </p>

            <div className="flex flex-wrap gap-3">
              {pdfUrl && (
                <a href={pdfUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] transition-all duration-150">
                  <Download className="w-5 h-5" />
                  {rtl ? "دانلود دیتاشیت" : "Download Datasheet"}
                </a>
              )}
              <Link href={`/${params.locale}/contact`} className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 text-white rounded-[10px] font-bold border border-white/10 hover:bg-white/10 transition-all duration-150">
                <Mail className="w-5 h-5" />
                {rtl ? "درخواست قیمت" : "Request Quote"}
              </Link>
            </div>

            {(p.warranty_product || p.warranty_power) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {p.warranty_product && (
                  <div className="flex items-center gap-2 text-[14px] text-[#94a3b8]">
                    <Shield className="w-4 h-4 text-[#F4a261]" strokeWidth={1.5} />
                    {p.warranty_product} {rtl ? "سال گارانتی محصول" : "yr product warranty"}
                  </div>
                )}
                {p.warranty_power && (
                  <div className="flex items-center gap-2 text-[14px] text-[#94a3b8]">
                    <Award className="w-4 h-4 text-[#F4a261]" strokeWidth={1.5} />
                    {p.warranty_power} {rtl ? "سال گارانتی توان" : "yr power warranty"}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══ SPECS ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto">
          <SpecsTable specs={p.pv_specs || p.tracker_specs || p.turbine_specs || p.storage_specs || p.structure_specs} lang={lang} />
        </div>
      </section>

      {/* ═══ DESCRIPTION ═══ */}
      {(p.description_fa || p.description_en) && (
        <section className="px-6 pb-24">
          <div className="max-w-[1280px] mx-auto">
            <div className="bg-[#0a1628] rounded-[16px] p-8 border border-white/5">
              <h2 className="text-[20px] font-bold mb-4">{rtl ? "توضیحات" : "Description"}</h2>
              <p className="text-[15px] text-[#94a3b8] leading-[28px] whitespace-pre-line">
                {rtl ? p.description_fa : p.description_en}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ═══ CERTIFICATES ═══ */}
      {p.certificates && p.certificates.length > 0 && (
        <section className="px-6 pb-24">
          <div className="max-w-[1280px] mx-auto">
            <div className="bg-[#0a1628] rounded-[16px] p-8 border border-white/5">
              <h2 className="text-[20px] font-bold mb-4">{rtl ? "گواهینامه‌ها" : "Certificates"}</h2>
              <div className="flex flex-wrap gap-2">
                {p.certificates.map((c: string, i: number) => (
                  <span key={i} className="px-4 py-2 bg-[#071426] border border-white/5 rounded-full text-[13px] text-[#94a3b8]" dir="ltr">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ CTA ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[800px] mx-auto text-center bg-[#0a1628] rounded-[16px] p-12 border border-white/5">
          <h2 className="text-[28px] font-bold mb-4">{rtl ? "سوالی درباره این محصول دارید؟" : "Questions about this product?"}</h2>
          <p className="text-[#94a3b8] text-[16px] leading-[26px] mb-8">
            {rtl ? "تیم فنی ما آماده پاسخگویی به سوالات شماست." : "Our technical team is ready to answer your questions."}
          </p>
          <Link href={`/${params.locale}/contact`} className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150">
            {rtl ? "تماس با ما" : "Contact Us"}
          </Link>
        </div>
      </section>
    </main>
  );
}

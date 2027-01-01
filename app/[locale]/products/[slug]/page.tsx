import { notFound } from "next/navigation";
import Link from "next/link";
import { client } from "@/lib/sanity";
import { Download, Mail, FileText, CheckCircle, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const CAT_LABEL: Record<string, { en: string; fa: string }> = {
  pv_module: { en: "ماژول خورشیدی", fa: "ماژول خورشیدی" },
  solar_tracker: { en: "ردیاب خورشیدی", fa: "ردیاب خورشیدی" },
  wind_turbine: { en: "توربین بادی", fa: "توربین بادی" },
  bess: { en: "ذخیره‌ساز انرژی", fa: "ذخیره‌ساز انرژی" },
  structure: { en: "سازه نصب", fa: "سازه نصب" },
};

function imgUrl(a: any, w = 1200): string {
  if (!a?.url) return "";
  return a.url.replace("images.", "cdn.").replace("-raw-", `-w${w}-`);
}

async function getProduct(slug: string) {
  const q = `*[_type=="product" && (slug.current=="${slug}" || product_id=="${slug}") && defined(product_name)][0]{
    _id,product_id,category,brand,manufacturer,product_name,model_code,product_status,
    summary_fa,summary_en,description_fa,description_en,applications,limitations,
    "slug":slug.current,
    image_main{asset->{url}},gallery[]{asset->{url}},datasheet_pdf{asset->{url}},
    datasheet_version,certificates,reviewed_by,
    pv_specs,tracker_specs,turbine_specs,storage_specs,structure_specs,
    seo_title,meta_description,h1
  }`;
  return await client.fetch(q);
}

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }): Promise<Metadata> {
  const p = await getProduct(params.slug);
  if (!p) return { title: "Not Found" };
  const lang = params.locale === "fa" ? "fa" : "en";
  const title = p.seo_title || `${p.product_name}${p.model_code ? ` ${p.model_code}` : ""} | PartoSolar`;
  const desc = p.meta_description || (lang === "fa" ? p.summary_fa : p.summary_en) || p.product_name;
  return {
    title,
    description: desc,
    alternates: { canonical: `https://partosolar.vercel.app/${params.locale}/products/${params.slug}` },
    openGraph: { title, description: desc, type: "website", locale: lang === "fa" ? "fa_IR" : "en_US", siteName: "PartoSolar" },
  };
}

function SpecsTable({ specs, category, lang }: { specs: any; category: string; lang: "fa" | "en" }) {
  if (!specs) return null;
  const rows: { label: string; value: string; unit?: string }[] = [];
  const push = (k: string, fa: string, en: string, unit = "") => {
    const v = specs[k];
    if (v === undefined || v === null || v === "") return;
    const d = typeof v === "boolean" ? (v ? (lang === "fa" ? "بله" : "Yes") : (lang === "fa" ? "خیر" : "No")) : String(v);
    rows.push({ label: lang === "fa" ? fa : en, value: d, unit });
  };

  if (category === "pv_module") {
    push("power_min", "حداقل توان", "Pmax min", "W"); push("power_max", "حداکثر توان", "Pmax max", "W");
    push("efficiency_max", "حداکثر بازده", "Max efficiency", "%"); push("cell_tech", "فناوری سلول", "Cell tech");
    push("cell_count", "تعداد سلول", "Cells"); push("half_cut", "نیم‌برش", "Half-cut"); push("bifacial", "دوطرفه", "Bifacial");
    push("bifaciality", "ضریب دوطرفگی", "Bifaciality", "%"); push("power_tolerance", "رواداری توان", "Power tolerance");
    push("noct", "دمای کاری نامی", "NOCT", "°C"); push("tc_pmax", "ضریب دمایی توان", "Coeff. Pmax", "%/°C");
    push("tc_voc", "ضریب دمایی Voc", "Coeff. Voc", "%/°C"); push("tc_isc", "ضریب دمایی Isc", "Coeff. Isc", "%/°C");
    push("temp_min", "حداقل دما", "Min temp", "°C"); push("temp_max", "حداکثر دما", "Max temp", "°C");
    push("max_system_voltage", "حداکثر ولتاژ سیستم", "Max system voltage", "V"); push("max_fuse", "حداکثر فیوز", "Max fuse", "A");
    push("length", "طول", "Length", "mm"); push("width", "عرض", "Width", "mm"); push("depth", "ضخامت", "Thickness", "mm");
    push("weight", "وزن", "Weight", "kg"); push("front_glass", "شیشه جلو", "Front glass"); push("back_glass", "شیشه پشت", "Back glass");
    push("frame", "قاب", "Frame"); push("junction_box", "جعبه اتصال", "J-box"); push("cable_section", "مقطع کابل", "Cable", "mm²");
    push("cable_length", "طول کابل", "Cable length"); push("connector", "کانکتور", "Connector");
    push("warranty_product", "گارانتی محصول", "Product warranty", "yr"); push("warranty_power", "گارانتی توان", "Power warranty", "yr");
    push("degradation_y1", "افت سال اول", "Y1 degradation", "%"); push("degradation_annual", "افت سالانه", "Annual degradation", "%");
    push("power_end", "توان سال ۳۰", "Power @30yr", "%"); push("modules_per_box", "در هر بسته", "Per box"); push("modules_per_container", "در کانتینر ۴۰'", "Per container");
  } else if (category === "solar_tracker") {
    push("tracker_type", "نوع ترکر", "Type"); push("configuration", "آرایش", "Configuration"); push("modules_max", "حداکثر ماژول", "Max modules");
    push("tracking_range", "محدوده ردیابی", "Tracking range", "°"); push("drive", "محرک", "Drive"); push("module_type", "نوع ماژول", "Supported modules");
    push("foundations", "فونداسیون", "Foundations"); push("pile_section", "مقطع پایه", "Pile section"); push("attachment", "اتصال ماژول", "Attachment");
    push("slope_ns", "شیب N-S", "N-S slope", "%"); push("slope_ew", "شیب E-W", "E-W slope", "%"); push("gcr_min", "حداقل GCR", "Min GCR", "%");
    push("wind_design", "سرعت باد طراحی", "Design wind", "m/s"); push("loads", "بار باد و برف", "Loads"); push("material", "جنس سازه", "Material");
    push("coating", "پوشش", "Coating"); push("controller", "کنترلر", "Controller"); push("ip", "درجه حفاظت", "IP"); push("algorithm", "الگوریتم", "Algorithm");
    push("wind_control", "کنترل باد", "Wind control"); push("anemometer", "بادسنج", "Anemometer"); push("night_stow", "حالت شبانه", "Night stow");
    push("communication", "ارتباطات", "Communication"); push("altitude_max", "حداکثر ارتفاع", "Max altitude", "m");
    push("temp_min", "حداقل دما", "Min temp", "°C"); push("temp_max", "حداکثر دما", "Max temp", "°C"); push("sensor", "حسگر", "Sensor");
    push("motor_energy", "مصرف موتور", "Motor energy", "kWh/day"); push("power_supply", "تغذیه", "Power supply");
    push("warranty_structure", "گارانتی سازه", "Structure warranty", "yr"); push("warranty_components", "گارانتی قطعات", "Component warranty", "yr");
  } else if (category === "wind_turbine") {
    push("rated_power", "توان نامی", "Rated power", "MW"); push("design_class", "کلاس IEC", "IEC class");
    push("cut_in", "سرعت شروع", "Cut-in", "m/s"); push("cut_out", "سرعت قطع", "Cut-out", "m/s"); push("rated_wind", "سرعت نامی", "Rated wind", "m/s");
    push("max_wind_10min", "حداکثر باد ۱۰دقیقه", "Max wind 10min", "m/s"); push("design_life", "عمر طراحی", "Design life", "yr");
    push("operational_life", "عمر بهره‌برداری", "Operational life", "yr"); push("altitude_max", "حداکثر ارتفاع", "Max altitude", "m");
    push("temp_min", "حداقل دما", "Min temp", "°C"); push("temp_max", "حداکثر دما", "Max temp", "°C"); push("temp_min_cold", "نسخه سردسیر", "Cold min", "°C");
    push("sound_power", "توان صوتی", "Sound power", "dB(A)"); push("grid_frequency", "فرکانس شبکه", "Grid freq", "Hz");
    push("nominal_voltage", "ولتاژ نامی", "Nominal voltage", "V"); push("rotor_diameter", "قطر روتور", "Rotor dia", "m");
    push("swept_area", "سطح جاروب", "Swept area", "m²"); push("pitch", "سیستم Pitch", "Pitch"); push("generator", "ژنراتور", "Generator");
    push("converter", "مبدل", "Converter"); push("converter_voltage", "ولتاژ مبدل", "Conv voltage", "V"); push("converter_frequency", "فرکانس مبدل", "Conv freq", "Hz");
    push("transformer", "ترانسفورماتور", "Transformer"); push("mv_voltage", "ولتاژ MV", "MV voltage", "kV"); push("gearbox", "گیربکس", "Gearbox");
    push("tower_type", "نوع برج", "Tower"); push("hub_heights", "ارتفاع هاب", "Hub heights", "m");
  } else if (category === "bess") {
    push("energy_nominal", "ظرفیت اسمی", "Nominal", "kWh"); push("energy_usable", "ظرفیت قابل استفاده", "Usable", "kWh");
    push("power_rated", "توان نامی", "Rated power", "kW"); push("c_rate", "نرخ C", "C-rate"); push("rte", "بازده رفت‌وبرگشت", "RTE", "%");
    push("dod", "عمق دشارژ", "DoD", "%"); push("chemistry", "شیمی باتری", "Chemistry"); push("cell_voltage", "ولتاژ سلول", "Cell voltage", "V");
    push("cell_capacity", "ظرفیت سلول", "Cell capacity", "Ah"); push("configuration", "آرایش", "Configuration");
    push("duration_min", "حداقل مدت", "Min duration", "h"); push("duration_max", "حداکثر مدت", "Max duration", "h");
    push("voltage_min", "حداقل ولتاژ", "Min voltage", "V"); push("voltage_max", "حداکثر ولتاژ", "Max voltage", "V"); push("cycle_life", "عمر چرخه", "Cycle life");
    push("width", "عرض", "Width", "mm"); push("height", "ارتفاع", "Height", "mm"); push("depth", "عمق", "Depth", "mm"); push("weight", "وزن", "Weight", "t");
    push("ip_container", "IP کانتینر", "IP container"); push("ip_module", "IP ماژول", "IP module");
    push("temp_min", "حداقل دما", "Min temp", "°C"); push("temp_max", "حداکثر دما", "Max temp", "°C"); push("derating_above", "کاهش توان بالای", "Derating above", "°C");
    push("altitude_max", "حداکثر ارتفاع", "Max altitude", "m"); push("humidity", "رطوبت", "Humidity"); push("cooling", "خنک‌کاری", "Cooling");
    push("cell_delta_t", "اختلاف دمای سلول", "Cell ΔT", "°C"); push("anticorrosion", "ضدخوردگی", "Anti-corrosion"); push("noise", "نویز", "Noise", "dB");
    push("noise_option", "نویز اختیاری", "Opt. noise", "dB"); push("fire_safety", "ایمنی حریق", "Fire safety"); push("fire_options", "گزینه‌های ایمنی", "Fire options");
    push("nfpa", "انطباق NFPA", "NFPA"); push("seismic", "استاندارد لرزه‌ای", "Seismic"); push("protocols", "پروتکل‌ها", "Protocols");
    push("layouts", "چیدمان", "Layouts"); push("architecture", "معماری", "Architecture"); push("warranty", "گارانتی", "Warranty", "yr");
  } else if (category === "structure") {
    push("structure_level", "سطح", "Level"); push("installation_location", "محل نصب", "Location"); push("mounting_angle", "زاویه نصب", "Angle");
    push("wind_load_ms", "بار باد", "Wind load", "m/s"); push("snow_load_kn_m2", "بار برف", "Snow load", "kN/m²");
    push("panel_orientation", "آرایش پنل", "Orientation"); push("design_standards", "استاندارد طراحی", "Standards");
    push("profile_material", "جنس پروفیل", "Profile material"); push("fastener_material", "جنس اتصالات", "Fastener material");
    push("warranty_years", "گارانتی", "Warranty", "yr"); push("compatible_module_frame_mm", "فریم سازگار", "Compat frame", "mm");
    push("max_span_mm", "حداکثر دهانه", "Max span", "mm"); push("structure_weight_kg_m2", "وزن سازه", "Weight", "kg/m²");
    push("model_code_part", "کد قطعه", "Part code"); push("material_part", "جنس", "Material"); push("surface_treatment", "پوشش سطح", "Surface");
    push("used_in_systems", "استفاده در", "Used in"); push("length_mm", "طول", "Length", "mm"); push("width_mm", "عرض", "Width", "mm");
    push("thickness_mm", "ضخامت", "Thick", "mm"); push("weight_kg", "وزن", "Weight", "kg"); push("load_capacity_kn", "ظرفیت باربری", "Load", "kN");
    push("torque_nm", "گشتاور", "Torque", "N·m");
  }

  if (!rows.length) return null;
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
            <span className="text-[14px] text-white font-medium text-left" dir="ltr">{r.value}{r.unit ? ` ${r.unit}` : ""}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VariantsTable({ variants, lang }: { variants: any[]; lang: "fa" | "en" }) {
  if (!variants || !variants.length) return null;
  const cols = [
    { k: "model_code", fa: "کد مدل", en: "Model" }, { k: "pmax_stc", fa: "Pmax (W)", en: "Pmax (W)" },
    { k: "vmpp_stc", fa: "Vmpp (V)", en: "Vmpp (V)" }, { k: "impp_stc", fa: "Impp (A)", en: "Impp (A)" },
    { k: "voc_stc", fa: "Voc (V)", en: "Voc (V)" }, { k: "isc_stc", fa: "Isc (A)", en: "Isc (A)" },
    { k: "efficiency", fa: "بازده (%)", en: "Eff (%)" },
  ];
  return (
    <div className="bg-[#0a1628] rounded-[16px] border border-white/5 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
        <CheckCircle className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
        <h2 className="text-[20px] font-bold">{lang === "fa" ? "واریانت‌های توان (STC)" : "Power Variants (STC)"}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[13px]" dir="ltr">
          <thead className="bg-[#071426]">
            <tr>{cols.map((c) => (<th key={c.k} className="px-4 py-3 text-left text-[#F4a261] font-medium whitespace-nowrap">{lang === "fa" ? c.fa : c.en}</th>))}</tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {variants.map((v: any, i: number) => (
              <tr key={i} className="hover:bg-white/[0.02]">{cols.map((c) => (<td key={c.k} className="px-4 py-3 text-[#94a3b8] whitespace-nowrap">{v[c.k] ?? "—"}</td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function ProductPage({ params }: { params: { locale: string; slug: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const rtl = lang === "fa";
  const p = await getProduct(params.slug);
  if (!p) notFound();

  const cat = CAT_LABEL[p.category] || { en: p.category, fa: p.category };
  const img = imgUrl(p.image_main?.asset);
  const gallery: string[] = (p.gallery || []).map((g: any) => imgUrl(g.asset)).filter(Boolean);
  const pdf = p.datasheet_pdf?.asset?.url;
  const specs = p.pv_specs || p.tracker_specs || p.turbine_specs || p.storage_specs || p.structure_specs;

  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.product_name, mpn: p.model_code || "", sku: p.product_id || "",
    brand: { "@type": "Brand", name: p.brand || "PartoSolar" }, description: rtl ? p.summary_fa : p.summary_en,
    image: img ? [img] : [], category: cat[lang],
    manufacturer: { "@type": "Organization", name: p.manufacturer || p.brand || "PartoSolar" },
    additionalProperty: specs ? Object.entries(specs).filter(([k, v]: any) => !Array.isArray(v) && v !== null && v !== undefined && v !== "" && k !== "_type").map(([k, v]: any) => ({ "@type": "PropertyValue", name: k, value: String(v) })) : [],
  };
  const bc = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: rtl ? "خانه" : "Home", item: `https://partosolar.vercel.app/${params.locale}` },
      { "@type": "ListItem", position: 2, name: rtl ? "محصولات" : "Products", item: `https://partosolar.vercel.app/${params.locale}/products` },
      { "@type": "ListItem", position: 3, name: p.product_name, item: `https://partosolar.vercel.app/${params.locale}/products/${params.slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-[#071426] text-white" dir={rtl ? "rtl" : "ltr"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bc) }} />

      <section className="pt-28 pb-4 px-6"><div className="max-w-[1280px] mx-auto">
        <Link href={`/${params.locale}/products`} className="inline-flex items-center gap-2 text-[13px] text-[#64748b] hover:text-[#F4a261] transition-colors">
          <ArrowLeft className="w-4 h-4" />{rtl ? "بازگشت به محصولات" : "Back to Products"}
        </Link>
      </div></section>

      <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          {img && <div className="aspect-[4/3] bg-[#0a1628] rounded-[16px] overflow-hidden border border-white/5"><img src={img} alt={p.product_name} className="w-full h-full object-cover" /></div>}
          {!img && <div className="aspect-[4/3] bg-[#0a1628] rounded-[16px] border border-white/5 flex items-center justify-center text-[#64748b]">{rtl ? "بدون تصویر" : "No Image"}</div>}
          {gallery.length > 0 && <div className="grid grid-cols-4 gap-3 mt-4">{gallery.slice(0, 4).map((g: any, i: number) => (<div key={i} className="aspect-square bg-[#0a1628] rounded-[10px] overflow-hidden border border-white/5"><img src={g} alt="" className="w-full h-full object-cover" /></div>))}</div>}
        </div>
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4a261]/10 text-[#F4a261] text-xs font-medium mb-4">{cat[lang]}</div>
          {p.brand && <div className="text-[14px] text-[#F4a261] font-medium mb-2">{p.brand}</div>}
          <h1 className="text-[32px] leading-[40px] font-extrabold mb-3">{p.product_name}</h1>
          {p.model_code && <div className="text-[16px] text-[#64748b] mb-6" dir="ltr">{p.model_code}</div>}
          {(p.summary_fa || p.summary_en) && <p className="text-[16px] text-[#94a3b8] leading-[28px] mb-8">{rtl ? p.summary_fa : p.summary_en}</p>}
          <div className="flex flex-wrap gap-3">
            {pdf && <a href={pdf} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] transition-all duration-150"><Download className="w-5 h-5" />{rtl ? "دانلود دیتاشیت" : "Download Datasheet"}</a>}
            <Link href={`/${params.locale}/contact`} className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 text-white rounded-[10px] font-bold border border-white/10 hover:bg-white/10 transition-all duration-150"><Mail className="w-5 h-5" />{rtl ? "درخواست قیمت" : "Request Quote"}</Link>
          </div>
        </div>
      </div></section>

      <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><SpecsTable specs={specs} category={p.category} lang={lang} /></div></section>

      {p.category === "pv_module" && p.pv_specs?.variants?.length > 0 && (
        <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><VariantsTable variants={p.pv_specs.variants} lang={lang} /></div></section>
      )}

      {p.applications && p.applications.length > 0 && (
        <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><div className="bg-[#0a1628] rounded-[16px] p-8 border border-white/5">
          <h2 className="text-[20px] font-bold mb-4">{rtl ? "کاربردها" : "Applications"}</h2>
          <div className="flex flex-wrap gap-2">{p.applications.map((a: string, i: number) => (<span key={i} className="px-4 py-2 bg-[#071426] border border-white/5 rounded-full text-[13px] text-[#94a3b8]">{a}</span>))}</div>
        </div></div></section>
      )}

      {(p.description_fa || p.description_en) && (
        <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><div className="bg-[#0a1628] rounded-[16px] p-8 border border-white/5">
          <h2 className="text-[20px] font-bold mb-4">{rtl ? "توضیحات" : "Description"}</h2>
          <p className="text-[15px] text-[#94a3b8] leading-[28px] whitespace-pre-line">{rtl ? p.description_fa : p.description_en}</p>
        </div></div></section>
      )}

      {p.limitations && (
        <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><div className="bg-[#0a1628] rounded-[16px] p-8 border border-yellow-500/20">
          <h2 className="text-[20px] font-bold mb-4 text-yellow-400">{rtl ? "محدودیت‌ها" : "Limitations"}</h2>
          <p className="text-[15px] text-[#94a3b8] leading-[28px] whitespace-pre-line">{p.limitations}</p>
        </div></div></section>
      )}

      {p.certificates && p.certificates.length > 0 && (
        <section className="px-6 pb-16"><div className="max-w-[1280px] mx-auto"><div className="bg-[#0a1628] rounded-[16px] p-8 border border-white/5">
          <h2 className="text-[20px] font-bold mb-4">{rtl ? "گواهینامه‌ها" : "Certificates"}</h2>
          <div className="flex flex-wrap gap-2">{p.certificates.map((c: string, i: number) => (<span key={i} className="px-4 py-2 bg-[#071426] border border-white/5 rounded-full text-[13px] text-[#94a3b8]" dir="ltr">{c}</span>))}</div>
        </div></div></section>
      )}

      <section className="px-6 pb-24"><div className="max-w-[800px] mx-auto text-center bg-[#0a1628] rounded-[16px] p-12 border border-white/5">
        <h2 className="text-[28px] font-bold mb-4">{rtl ? "سوالی درباره این محصول دارید؟" : "Questions about this product?"}</h2>
        <p className="text-[#94a3b8] text-[16px] leading-[26px] mb-8">{rtl ? "تیم فنی ما آماده پاسخگویی است." : "Our technical team is ready to help."}</p>
        <Link href={`/${params.locale}/contact`} className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150">{rtl ? "تماس با ما" : "Contact Us"}</Link>
      </div></section>
    </main>
  );
}

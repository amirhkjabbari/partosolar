import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, Send, ArrowRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { client } from "@/lib/sanity";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props { params: { locale: string }; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: params.locale === "fa" ? "تماس با ما | پارتوسولار" : "Contact Us | PartoSolar",
  };
}

// نقشهٔ خودکار مختصات شهرها (اگر کاربر lat/lng وارد نکرد)
const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  "تهران": { lat: 35.6892, lng: 51.389 }, "tehran": { lat: 35.6892, lng: 51.389 },
  "قزوین": { lat: 36.2688, lng: 50.0041 }, "qazvin": { lat: 36.2688, lng: 50.0041 },
  "یی‌وو": { lat: 29.3069, lng: 120.0731 }, "یی وو": { lat: 29.3069, lng: 120.0731 }, "ییوو": { lat: 29.3069, lng: 120.0731 }, "yi wu": { lat: 29.3069, lng: 120.0731 }, "yiwu": { lat: 29.3069, lng: 120.0731 },
  "شانگهای": { lat: 31.2304, lng: 121.4737 }, "shanghai": { lat: 31.2304, lng: 121.4737 },
  "مشهد": { lat: 36.2605, lng: 59.6168 }, "mashhad": { lat: 36.2605, lng: 59.6168 },
  "اصفهان": { lat: 32.6546, lng: 51.668 }, "isfahan": { lat: 32.6546, lng: 51.668 },
  "تبریز": { lat: 38.0962, lng: 46.2738 }, "tabriz": { lat: 38.0962, lng: 46.2738 },
  "کرج": { lat: 35.8327, lng: 50.9915 }, "karaj": { lat: 35.8327, lng: 50.9915 },
  "شیراز": { lat: 29.5918, lng: 52.5837 }, "shiraz": { lat: 29.5918, lng: 52.5837 },
  "دبی": { lat: 25.2048, lng: 55.2708 }, "dubai": { lat: 25.2048, lng: 55.2708 },
  "استانبول": { lat: 41.0082, lng: 28.9784 }, "istanbul": { lat: 41.0082, lng: 28.9784 },
  "پکن": { lat: 39.9042, lng: 116.4074 }, "beijing": { lat: 39.9042, lng: 116.4074 },
  "گوانگجو": { lat: 23.1291, lng: 113.2644 }, "guangzhou": { lat: 23.1291, lng: 113.2644 },
  "شنژن": { lat: 22.5431, lng: 114.0579 }, "shenzhen": { lat: 22.5431, lng: 114.0579 },
};

function resolveCoords(city: string, lat?: number, lng?: number) {
  if (lat && lng) return { lat, lng };
  const key = (city || "").trim().toLowerCase();
  return CITY_COORDS[key] || CITY_COORDS[city] || null;
}

export default async function ContactPage({ params }: Props) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const rtl = lang === "fa";

  let c: any = null;
  try {
    c = await client.fetch(`*[_type == "contact"][0]`);
  } catch (e) {}

  const t = (en?: string, fa?: string) => rtl ? (fa || en || "") : (en || fa || "");

  const heroTitle = t(c?.hero_title_en, c?.hero_title_fa) || (rtl ? "تماس با ما" : "Contact Us");
  const heroSubtitle = t(c?.hero_subtitle_en, c?.hero_subtitle_fa);

  const email = c?.email || "Technical@partosolar.com";
  const phone = c?.phone || "+98 912 736 8463";
  const whatsapp = c?.whatsapp || "+98 912 736 8463";

  let offices: any[] = [];

  if (c?.offices && Array.isArray(c.offices) && c.offices.length > 0) {
    offices = c.offices.map((o: any) => {
      const city = t(o.city_en, o.city_fa);
      const coords = resolveCoords(city, o.lat, o.lng);
      return {
        city,
        role: t(o.role_en, o.role_fa),
        address: t(o.address_en, o.address_fa),
        phone: o.phone || "",
        email: o.email || "",
        flagCode: o.flag_code || "ir",
        lat: coords?.lat,
        lng: coords?.lng,
      };
    });
  }

  const o1City = t(c?.office1_city_en, c?.office1_city_fa);
  const o2City = t(c?.office2_city_en, c?.office2_city_fa);

  if (o1City && !offices.find((o) => o.city === o1City)) {
    const coords = resolveCoords(o1City);
    offices.push({ city: o1City, role: rtl ? "دفتر مرکزی" : "Head Office", address: t(c?.office1_address_en, c?.office1_address_fa), phone: c?.office1_phone || "", email: c?.office1_email || "", flagCode: "ir", lat: coords?.lat, lng: coords?.lng });
  }
  if (o2City && !offices.find((o) => o.city === o2City)) {
    const coords = resolveCoords(o2City);
    offices.push({ city: o2City, role: rtl ? "دفتر چین" : "China Office", address: t(c?.office2_address_en, c?.office2_address_fa), phone: c?.office2_phone || "", email: c?.office2_email || "", flagCode: "cn", lat: coords?.lat, lng: coords?.lng });
  }

  return (
    <main className="min-h-screen bg-[#071426] text-white" dir={rtl ? "rtl" : "ltr"}>
      {/* ═══ HERO ═══ */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="max-w-[800px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4a261]/30 text-[#F4a261] text-sm mb-8">
            <Phone className="w-4 h-4" strokeWidth={1.5} />
            {rtl ? "ارتباط مستقیم" : "Direct Contact"}
          </div>
          <h1 className="text-[40px] leading-[48px] font-extrabold mb-4 tracking-tight">{heroTitle}</h1>
          {heroSubtitle && <p className="text-[#94a3b8] text-[16px] leading-[26px] max-w-[600px] mx-auto">{heroSubtitle}</p>}
        </div>
      </section>

      {/* ═══ MAIN GRID: INFO + FORM ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <a href={`mailto:${email}`} className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms]">
              <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} /></div>
              <div className="min-w-0"><div className="text-[14px] text-[#64748b] mb-0.5">{rtl ? "ایمیل" : "Email"}</div><div className="text-[16px] font-semibold truncate" dir="ltr">{email}</div></div>
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms]">
              <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} /></div>
              <div className="min-w-0"><div className="text-[14px] text-[#64748b] mb-0.5">{rtl ? "تلفن" : "Phone"}</div><div className="text-[16px] font-semibold truncate" dir="ltr">{phone}</div></div>
            </a>
            <a href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms]">
              <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0"><MessageCircle className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} /></div>
              <div className="min-w-0"><div className="text-[14px] text-[#64748b] mb-0.5">WhatsApp</div><div className="text-[16px] font-semibold truncate" dir="ltr">{whatsapp}</div></div>
            </a>
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
        </div>
      </section>

      {/* ═══ OFFICES (each with its own map) ═══ */}
      {offices.length > 0 && (
        <section className="px-6 pb-24">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-[28px] leading-[36px] font-bold mb-2">{rtl ? "دفاتر ما" : "Our Offices"}</h2>
              <p className="text-[#64748b] text-[14px]">{rtl ? "حضور فیزیکی در سراسر جهان" : "Physical presence worldwide"}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {offices.map((office, idx) => (
                <div key={idx} className="group bg-[#0a1628] rounded-[16px] p-8 border border-white/5 hover:border-[#F4a261]/20 hover:shadow-[0_8px_24px_rgba(0,0,0,.32),0_16px_48px_rgba(0,0,0,.20)] hover:-translate-y-1 transition-all duration-[250ms]">
                  <div className="flex items-center gap-3 mb-6">
                    <img src={`https://flagcdn.com/w40/${office.flagCode?.toLowerCase() || "ir"}.png`} alt="" className="w-7 h-5 rounded-sm object-cover" />
                    <div>
                      <h3 className="text-[20px] leading-[28px] font-bold">{office.city}</h3>
                      {office.role && <p className="text-[14px] text-[#64748b]">{office.role}</p>}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {office.address && (
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#F4a261] mt-0.5 shrink-0" strokeWidth={1.5} />
                        <span className="text-[14px] text-[#94a3b8] leading-[22px]">{office.address}</span>
                      </div>
                    )}
                    {office.phone && (
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-[14px] text-[#94a3b8] hover:text-[#F4a261] transition-colors duration-150" dir="ltr">
                        <Phone className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />{office.phone}
                      </a>
                    )}
                    {office.email && (
                      <a href={`mailto:${office.email}`} className="flex items-center gap-3 text-[14px] text-[#94a3b8] hover:text-[#F4a261] transition-colors duration-150" dir="ltr">
                        <Mail className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />{office.email}
                      </a>
                    )}
                  </div>

                  {/* نقشه داخل کارت */}
                  {office.lat && office.lng && (
                    <div className="mt-6 rounded-[12px] overflow-hidden border border-white/5">
                      <div className="bg-[#071426] px-4 py-2.5 text-[12px] text-[#64748b] flex items-center gap-2 border-b border-white/5">
                        <MapPin className="w-3.5 h-3.5 text-[#F4a261]" strokeWidth={1.5} />
                        {rtl ? "نقشه موقعیت دفتر" : "Office Location"}
                      </div>
                      <iframe
                        src={`https://www.openstreetmap.org/export/embed.html?bbox=${(office.lng - 0.05).toFixed(4)}%2C${(office.lat - 0.04).toFixed(4)}%2C${(office.lng + 0.05).toFixed(4)}%2C${(office.lat + 0.04).toFixed(4)}&layer=mapnik&marker=${office.lat}%2C${office.lng}`}
                        width="100%"
                        height="240"
                        style={{ border: 0, display: "block" }}
                        loading="lazy"
                        title={`Map: ${office.city}`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[800px] mx-auto text-center bg-[#0a1628] rounded-[16px] p-12 border border-white/5">
          <h2 className="text-[28px] leading-[36px] font-bold mb-4">{rtl ? "آماده شروع هستید؟" : "Ready to Start?"}</h2>
          <p className="text-[#94a3b8] text-[16px] leading-[26px] mb-8">{rtl ? "یک جلسهٔ فنی ۳۰ دقیقه‌ای رزرو کنید. بدون تعهد." : "Book a 30-minute technical call. No commitment."}</p>
          <Link href={`/${params.locale}`} className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150">
            {rtl ? "بازگشت به صفحه اصلی" : "Back to Home"}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}


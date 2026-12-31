import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, Clock, Send, ArrowRight } from "lucide-react";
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

  const offices = [
    {
      city: t(c?.office1_city_en, c?.office1_city_fa),
      address: t(c?.office1_address_en, c?.office1_address_fa),
      phone: c?.office1_phone || "",
      email: c?.office1_email || "",
      role: rtl ? "دفتر مرکزی" : "Head Office",
      flagCode: "ir",
    },
    {
      city: t(c?.office2_city_en, c?.office2_city_fa),
      address: t(c?.office2_address_en, c?.office2_address_fa),
      phone: c?.office2_phone || "",
      email: c?.office2_email || "",
      role: rtl ? "دفتر چین" : "China Office",
      flagCode: "cn",
    },
  ].filter((o) => o.city);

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
          {heroSubtitle && (
            <p className="text-[#94a3b8] text-[16px] leading-[26px] max-w-[600px] mx-auto">{heroSubtitle}</p>
          )}
        </div>
      </section>

      {/* ═══ MAIN GRID: INFO + FORM ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <a href={`mailto:${email}`} className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms]">
              <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4a261]/20 transition-colors duration-150">
                <Mail className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] leading-[22px] text-[#64748b] mb-0.5">{rtl ? "ایمیل" : "Email"}</div>
                <div className="text-[16px] leading-[26px] font-semibold text-white truncate" dir="ltr">{email}</div>
              </div>
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms]">
              <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4a261]/20 transition-colors duration-150">
                <Phone className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] leading-[22px] text-[#64748b] mb-0.5">{rtl ? "تلفن" : "Phone"}</div>
                <div className="text-[16px] leading-[26px] font-semibold text-white truncate" dir="ltr">{phone}</div>
              </div>
            </a>
            <a href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms]">
              <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4a261]/20 transition-colors duration-150">
                <MessageCircle className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className="text-[14px] leading-[22px] text-[#64748b] mb-0.5">WhatsApp</div>
                <div className="text-[16px] leading-[26px] font-semibold text-white truncate" dir="ltr">{whatsapp}</div>
              </div>
            </a>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ═══ OFFICES ═══ */}
      {offices.length > 0 && (
        <section className="px-6 pb-24">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-[28px] leading-[36px] font-bold mb-2">{rtl ? "دفاتر ما" : "Our Offices"}</h2>
              <p className="text-[#64748b] text-[14px]">{rtl ? "حضور فیزیکی در ایران و چین" : "Physical presence in Iran & China"}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offices.map((office, idx) => (
                <div key={idx} className="group bg-[#0a1628] rounded-[16px] p-8 border border-white/5 hover:border-[#F4a261]/20 hover:shadow-[0_8px_24px_rgba(0,0,0,.32),0_16px_48px_rgba(0,0,0,.20)] hover:-translate-y-1 transition-all duration-[250ms]">
                  <div className="flex items-center gap-3 mb-6">
                    <img src={"https://flagcdn.com/w40/" + office.flagCode + ".png"} alt="" className="w-7 h-5 rounded-sm object-cover" />
                    <div>
                      <h3 className="text-[20px] leading-[28px] font-bold">{office.city}</h3>
                      <p className="text-[14px] text-[#64748b]">{office.role}</p>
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
                        <Phone className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />
                        {office.phone}
                      </a>
                    )}
                    {office.email && (
                      <a href={`mailto:${office.email}`} className="flex items-center gap-3 text-[14px] text-[#94a3b8] hover:text-[#F4a261] transition-colors duration-150" dir="ltr">
                        <Mail className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />
                        {office.email}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ MAPS (OpenStreetMap — works in Iran & China) ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[16px] overflow-hidden border border-white/5 shadow-[0_4px_12px_rgba(0,0,0,.28)]">
              <div className="bg-[#0a1628] px-5 py-3 border-b border-white/5 text-[14px] font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F4a261]" strokeWidth={1.5} />
                {rtl ? "دفتر تهران" : "Tehran Office"}
              </div>
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=51.38%2C35.75%2C51.49%2C35.84&layer=mapnik&marker=35.795%2C51.435"
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                title="PartoSolar Tehran Office"
              />
            </div>
            <div className="rounded-[16px] overflow-hidden border border-white/5 shadow-[0_4px_12px_rgba(0,0,0,.28)]">
              <div className="bg-[#0a1628] px-5 py-3 border-b border-white/5 text-[14px] font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F4a261]" strokeWidth={1.5} />
                {rtl ? "دفتر یی‌وو" : "Yiwu Office"}
              </div>
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=119.98%2C29.24%2C120.16%2C29.38&layer=mapnik&marker=29.31%2C120.07"
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                title="PartoSolar Yiwu Office"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[800px] mx-auto text-center bg-[#0a1628] rounded-[16px] p-12 border border-white/5">
          <h2 className="text-[28px] leading-[36px] font-bold mb-4">{rtl ? "آماده شروع هستید؟" : "Ready to Start?"}</h2>
          <p className="text-[#94a3b8] text-[16px] leading-[26px] mb-8">
            {rtl ? "یک جلسهٔ فنی ۳۰ دقیقه‌ای رزرو کنید. بدون تعهد." : "Book a 30-minute technical call. No commitment."}
          </p>
          <Link href={`/${params.locale}`} className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150">
            {rtl ? "بازگشت به صفحه اصلی" : "Back to Home"}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, Clock, Building2, Globe, Send, ArrowRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { getContactData } from "@/lib/data/cms";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props { params: { locale: string }; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: params.locale === "fa" ? "تماس با ما | پارتوسولار" : "Contact Us | PartoSolar",
    description: "Get in touch with PartoSolar for solar, wind, and hybrid energy projects.",
  };
}

export default async function ContactPage({ params }: Props) {
  const lang = params.locale === "fa" ? "fa" : "en";
  const rtl = lang === "fa";
  const data = await getContactData();

  const t = (obj?: { en: string; fa: string }) => rtl ? (obj?.fa || obj?.en || "") : (obj?.en || obj?.fa || "");

  const heroTitle = t(data.heroTitle);
  const heroSubtitle = t(data.heroSubtitle);

  const infoIconMap: Record<string, any> = {
    Mail, Phone, MessageCircle, MapPin, Globe, Building2, Clock, Send,
  };

  return (
    <main className="min-h-screen bg-[#071426] text-white" dir={rtl ? "rtl" : "ltr"}>
      {/* ═══ HERO ═══ */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="max-w-[800px] mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4a261]/30 text-[#F4a261] text-sm mb-8">
            <Phone className="w-4 h-4" strokeWidth={1.5} />
            {rtl ? "ارتباط مستقیم" : "Direct Contact"}
          </div>
          <h1 className="text-[40px] leading-[48px] font-extrabold mb-4 tracking-tight">
            {heroTitle || (rtl ? "بیایید صحبت کنیم" : "Let's Talk")}
          </h1>
          {heroSubtitle && (
            <p className="text-[#94a3b8] text-[16px] leading-[26px] max-w-[600px] mx-auto">
              {heroSubtitle}
            </p>
          )}
        </div>
      </section>

      {/* ═══ MAIN GRID: INFO + FORM ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT: Contact Info — 5 cols */}
          <div className="lg:col-span-5 space-y-4">
            {data.contactInfo.length > 0 ? (
              data.contactInfo.map((item, idx) => {
                const Icon = infoIconMap[item.icon] || Mail;
                return (
                  <a
                    key={idx}
                    href={item.href || "#"}
                    target={item.href?.startsWith("http") ? "_blank" : undefined}
                    rel="noopener"
                    className="group flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 hover:shadow-[0_4px_12px_rgba(0,0,0,.28),0_8px_24px_rgba(0,0,0,.18)] hover:-translate-y-0.5 transition-all duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                  >
                    <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center shrink-0 group-hover:bg-[#F4a261]/20 transition-colors duration-150">
                      <Icon className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] leading-[22px] text-[#64748b] mb-0.5">{t(item.label)}</div>
                      <div className="text-[16px] leading-[26px] font-semibold text-white truncate" dir="ltr">
                        {t(item.value)}
                      </div>
                    </div>
                  </a>
                );
              })
            ) : (
              <>
                <a href="mailto:Technical@partosolar.com" className="flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 transition-all duration-250">
                  <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[14px] text-[#64748b]">{rtl ? "ایمیل" : "Email"}</div>
                    <div className="text-[16px] font-semibold" dir="ltr">Technical@partosolar.com</div>
                  </div>
                </a>
                <a href="tel:+989127368463" className="flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 transition-all duration-250">
                  <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[14px] text-[#64748b]">{rtl ? "تلفن" : "Phone"}</div>
                    <div className="text-[16px] font-semibold" dir="ltr">+98 912 736 8463</div>
                  </div>
                </a>
                <a href="https://wa.me/989127368463" target="_blank" rel="noopener" className="flex items-center gap-4 p-6 bg-[#0a1628] rounded-[16px] border border-white/5 hover:border-[#F4a261]/30 transition-all duration-250">
                  <div className="w-12 h-12 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[14px] text-[#64748b]">WhatsApp</div>
                    <div className="text-[16px] font-semibold" dir="ltr">+98 912 736 8463</div>
                  </div>
                </a>
              </>
            )}
          </div>

          {/* RIGHT: Form — 7 cols */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ═══ OFFICES ═══ */}
      {data.offices.length > 0 && (
        <section className="px-6 pb-24">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-[28px] leading-[36px] font-bold mb-2">
                {rtl ? "دفاتر ما" : "Our Offices"}
              </h2>
              <p className="text-[#64748b] text-[14px]">
                {rtl ? "حضور فیزیکی در ایران و چین" : "Physical presence in Iran & China"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.offices.map((office, idx) => (
                <div
                  key={idx}
                  className="group bg-[#0a1628] rounded-[16px] p-8 border border-white/5 hover:border-[#F4a261]/20 hover:shadow-[0_8px_24px_rgba(0,0,0,.32),0_16px_48px_rgba(0,0,0,.20)] hover:-translate-y-1 transition-all duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl">{office.flag}</span>
                    <div>
                      <h3 className="text-[20px] leading-[28px] font-bold">
                        {rtl ? office.city_fa : office.city_en}
                      </h3>
                      <p className="text-[14px] text-[#64748b]">
                        {rtl ? office.role_fa : office.role_en}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {office.address_en && (
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#F4a261] mt-0.5 shrink-0" strokeWidth={1.5} />
                        <span className="text-[14px] text-[#94a3b8] leading-[22px]">
                          {rtl ? office.address_fa : office.address_en}
                        </span>
                      </div>
                    )}
                    {office.phone && (
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-[14px] text-[#94a3b8] hover:text-[#F4a261] transition-colors duration-150" dir="ltr">
                        <Phone className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />
                        {office.phone}
                      </a>
                    )}
                    {office.whatsapp && (
                      <a href={`https://wa.me/${office.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="flex items-center gap-3 text-[14px] text-[#94a3b8] hover:text-[#F4a261] transition-colors duration-150" dir="ltr">
                        <MessageCircle className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />
                        WhatsApp
                      </a>
                    )}
                    {office.email && (
                      <a href={`mailto:${office.email}`} className="flex items-center gap-3 text-[14px] text-[#94a3b8] hover:text-[#F4a261] transition-colors duration-150" dir="ltr">
                        <Mail className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />
                        {office.email}
                      </a>
                    )}
                    {office.working_hours && (
                      <div className="flex items-center gap-3 text-[14px] text-[#64748b]">
                        <Clock className="w-4 h-4 text-[#F4a261] shrink-0" strokeWidth={1.5} />
                        {office.working_hours}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ MAP ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[1280px] mx-auto">
          <div className="rounded-[16px] overflow-hidden border border-white/5 shadow-[0_4px_12px_rgba(0,0,0,.28)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.4!2d51.38!3d35.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z5rWL6K+V!5e0!3m2!1sen!2s!4v1"
              width="100%"
              height="400"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PartoSolar Office Locations"
            />
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="px-6 pb-24">
        <div className="max-w-[800px] mx-auto text-center bg-[#0a1628] rounded-[16px] p-12 border border-white/5">
          <h2 className="text-[28px] leading-[36px] font-bold mb-4">
            {rtl ? "آماده شروع هستید؟" : "Ready to Start?"}
          </h2>
          <p className="text-[#94a3b8] text-[16px] leading-[26px] mb-8">
            {rtl
              ? "یک جلسهٔ فنی ۳۰ دقیقه‌ای رزرو کنید. بدون تعهد."
              : "Book a 30-minute technical call. No commitment."}
          </p>
          <Link
            href={`/${params.locale}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-[10px] font-bold hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150"
          >
            {rtl ? "بازگشت به صفحه اصلی" : "Back to Home"}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}

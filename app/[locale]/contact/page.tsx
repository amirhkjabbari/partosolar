import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import { client } from "@/lib/sanity";

export const dynamic = "force-dynamic";

export default async function ContactPage({ params }: { params: { locale: string } }) {
  const lang = params.locale === "fa" ? "fa" : "en";
  let c: any = null;
  try {
    c = await client.fetch(`*[_type == "contact"][0]`);
  } catch (e) {}

  const t = (en: string | undefined, fa: string | undefined) => (lang === "fa" ? (fa || en) : (en || fa)) || "";

  const heroTitle = t(c?.hero_title_en, c?.hero_title_fa);
  const heroTitle2 = t(c?.hero_title2_en, c?.hero_title2_fa);
  const heroSubtitle = t(c?.hero_subtitle_en, c?.hero_subtitle_fa);
  const infoTitle = t(c?.info_title_en, c?.info_title_fa);
  const officesTitle = t(c?.offices_title_en, c?.offices_title_fa);

  const email = c?.email || "info@partosolar.com";
  const phone = c?.phone || "+98 21 1234 5678";
  const whatsapp = c?.whatsapp || "+98 912 123 4567";

  const offices = [
    {
      city: t(c?.office1_city_en, c?.office1_city_fa),
      address: t(c?.office1_address_en, c?.office1_address_fa),
      phone: c?.office1_phone || "",
      email: c?.office1_email || "",
    },
    {
      city: t(c?.office2_city_en, c?.office2_city_fa),
      address: t(c?.office2_address_en, c?.office2_address_fa),
      phone: c?.office2_phone || "",
      email: c?.office2_email || "",
    },
  ].filter((o) => o.city);

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{heroTitle}</h1>
          {heroTitle2 && <p className="text-xl text-[#f4a261] mb-4">{heroTitle2}</p>}
          {heroSubtitle && <p className="text-gray-400 max-w-2xl mx-auto">{heroSubtitle}</p>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Info */}
          <div>
            {infoTitle && <h2 className="text-2xl font-bold mb-6">{infoTitle}</h2>}
            <div className="space-y-4">
              <a href={`mailto:${email}`} className="flex items-center gap-4 p-4 bg-[#1a2a44] rounded-lg hover:bg-[#2a3a54] transition">
                <span className="text-2xl">✉️</span>
                <div>
                  <div className="text-sm text-gray-400">{lang === "fa" ? "ایمیل" : "Email"}</div>
                  <div className="font-semibold" dir="ltr">{email}</div>
                </div>
              </a>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-4 p-4 bg-[#1a2a44] rounded-lg hover:bg-[#2a3a54] transition">
                <span className="text-2xl">📞</span>
                <div>
                  <div className="text-sm text-gray-400">{lang === "fa" ? "تلفن" : "Phone"}</div>
                  <div className="font-semibold" dir="ltr">{phone}</div>
                </div>
              </a>
              <a href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener" className="flex items-center gap-4 p-4 bg-[#1a2a44] rounded-lg hover:bg-[#2a3a54] transition">
                <span className="text-2xl">💬</span>
                <div>
                  <div className="text-sm text-gray-400">WhatsApp</div>
                  <div className="font-semibold" dir="ltr">{whatsapp}</div>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>
        </div>

        {/* Offices */}
        {offices.length > 0 && (
          <div>
            {officesTitle && <h2 className="text-2xl font-bold mb-6 text-center">{officesTitle}</h2>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offices.map((o, i) => (
                <div key={i} className="bg-[#1a2a44] rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-2">{o.city}</h3>
                  <p className="text-gray-400 mb-4">{o.address}</p>
                  {o.phone && (
                    <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="block text-sm text-[#f4a261] mb-1" dir="ltr">📞 {o.phone}</a>
                  )}
                  {o.email && (
                    <a href={`mailto:${o.email}`} className="block text-sm text-[#f4a261]" dir="ltr">✉️ {o.email}</a>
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

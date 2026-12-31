import path from "path";
import fs from "@/lib/fs";
import matter from 'gray-matter';
import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { HeroSection } from '@/components/hero/HeroSection';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import Link from 'next/link';
import { ArrowRight, Zap, Cpu, Battery, Shield, Globe, Award, Sun, Wind, Leaf, Layers } from 'lucide-react';
import { getProducts, getProjects } from '@/lib/data/cms';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: 'PARTOSOLAR — POWERING TOMORROW',
    description: 'International renewable energy technology and EPC company.',
  };
}

export default async function HomePage({ params }: Props) {
  const lang: 'en' | 'fa' = params.locale === 'fa' ? 'fa' : 'en';
  const cmsProducts = await getProducts();
  const cmsProjects = await getProjects();
  
  const homeFile = path.join(process.cwd(), "lib", "data", "home", "home.md");
  let cmsData: any = {};
  if (fs.existsSync(homeFile)) {
    const { data } = matter(fs.readFileSync(homeFile, "utf-8"));
    cmsData = data;
  }
  const dict = await getDictionary(params.locale as Locale);
  const heroTitle = cmsData["hero_title_" + lang] || dict.home?.title || "Engineering Energy, Building the Future";
  const heroTitle2 = cmsData["hero_title2_" + lang] || "";
  const heroBlock = (cmsData.blocks || []).find((b: any) => b.type === "hero");
  const heroBg = ((heroBlock && heroBlock.attrs && heroBlock.attrs.bgImages) || []).map((im: any) => (typeof im === "string" ? im : im.src));
  const heroSubtitle = cmsData["hero_subtitle_" + lang] || dict.home?.subtitle || "";

  const locale = params.locale as Locale;

  // نمایش ۳ پروژهٔ اول (اگر وجود داشته باشند)
  const featuredProjects = (cmsProjects || []).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#0a1628] text-white">
      {/* HERO — بدون آمار (آمار فقط در بخش Stats) */}
      <HeroSection title={heroTitle} title2={heroTitle2} subtitle={heroSubtitle} bgImages={heroBg} showStats={false} />

      {/* SOLUTIONS — ۴ کارت */}
      <AnimatedSection direction="up">
        <section className="py-24 px-6 bg-[#071426]">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F4a261]/30 text-[#F4a261] text-sm mb-6">
                <Leaf className="w-4 h-4" />
                {lang === 'fa' ? 'راهکارهای انرژی پاک' : 'Clean Energy Solutions'}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                {lang === 'fa' ? 'تجهیزات Tier-1 برای هر مقیاس' : 'Tier-1 Equipment for Every Scale'}
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                {lang === 'fa' 
                  ? 'از پنل خورشیدی تا توربین بادی و سیستم‌های ذخیره‌سازی — همه از کارخانه‌های معتبر جهانی.'
                  : 'From solar panels to wind turbines and storage systems — all from certified global manufacturers.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Sun, titleFa: 'انرژی خورشیدی', titleEn: 'Solar Energy', descFa: 'پنل‌های Monocrystalline، TOPCon و Bifacial با گارانتی ۲۵ ساله.', descEn: 'Monocrystalline, TOPCon and Bifacial panels with 25-year warranty.' },
                { icon: Wind, titleFa: 'انرژی بادی', titleEn: 'Wind Energy', descFa: 'توربین‌های افقی و عمودی از ۱۰ کیلووات تا چند مگاوات.', descEn: 'Horizontal and vertical turbines from 10kW to multi-MW.' },
                { icon: Battery, titleFa: 'ذخیره‌سازی', titleEn: 'Energy Storage', descFa: 'سیستم‌های BESS کانتینری با باتری LiFePO4.', descEn: 'Containerized BESS with LiFePO4 batteries.' },
                { icon: Layers, titleFa: 'راهکارهای هیبرید', titleEn: 'Hybrid Solutions', descFa: 'ترکیب خورشید + باد + ذخیره برای پایداری ۲۴ ساعته.', descEn: 'Solar + wind + storage for 24/7 stability.' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="group bg-[#0a1628] rounded-2xl p-8 border border-white/5 hover:border-[#F4a261]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(244,162,97,0.3)]">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F4a261]/20 to-[#F4a261]/5 flex items-center justify-center mb-6 group-hover:from-[#F4a261]/30 group-hover:to-[#F4a261]/10 transition-all duration-300">
                      <Icon className="w-7 h-7 text-[#F4a261]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-[#F4a261] transition-colors duration-300">
                      {lang === 'fa' ? item.titleFa : item.titleEn}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {lang === 'fa' ? item.descFa : item.descEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* STATS — آمار فقط اینجا */}
      <AnimatedSection direction="up">
        <section className="py-20 px-6 bg-gradient-to-b from-[#071426] to-[#0a1628] border-y border-white/5">
          <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: '+20', labelFa: 'سال تجربه', labelEn: 'Years Experience' },
              { value: '+15', labelFa: 'کشور', labelEn: 'Countries' },
              { value: '+40', labelFa: 'پروژه', labelEn: 'Projects' },
              { value: '+500', labelFa: 'مگاوات', labelEn: 'MW Delivered' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="text-5xl md:text-6xl font-bold text-[#F4a261] mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {lang === 'fa' ? stat.labelFa : stat.labelEn}
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* FEATURED PROJECTS — جدید (از CMS) */}
      {featuredProjects.length > 0 && (
        <AnimatedSection direction="up">
          <section className="py-24 px-6 bg-[#0a1628]">
            <div className="max-w-[1280px] mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                  {lang === 'fa' ? 'پروژه‌های اخیر' : 'Recent Projects'}
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  {lang === 'fa' 
                    ? 'نمونه‌هایی از پروژه‌های تحویل‌شده در سراسر جهان.'
                    : 'Selected projects delivered worldwide.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredProjects.map((project: any, idx: number) => (
                  <div key={idx} className="group rounded-2xl overflow-hidden border border-white/5 hover:border-[#F4a261]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
                    <div className="aspect-[16/10] overflow-hidden bg-[#071426]">
                      {project.image ? (
                        <img 
                          src={project.image} 
                          alt={lang === 'fa' ? project.name_fa : project.name_en}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                          {lang === 'fa' ? 'بدون تصویر' : 'No Image'}
                        </div>
                      )}
                    </div>
                    <div className="p-6 bg-[#071426]">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 rounded bg-[#F4a261]/10 text-[#F4a261]">
                          {project.year || '—'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {lang === 'fa' ? project.location_fa : project.location_en}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-[#F4a261] transition-colors duration-300">
                        {lang === 'fa' ? project.name_fa : project.name_en}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                        {lang === 'fa' ? project.description_fa : project.description_en}
                      </p>
                      {project.capacity && (
                        <div className="mt-4 pt-4 border-t border-white/5">
                          <span className="text-[#F4a261] font-bold text-sm">
                            {project.capacity}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Link 
                  href={`/${locale}/projects`}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  {lang === 'fa' ? 'مشاهده همهٔ پروژه‌ها' : 'View All Projects'}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </section>
        </AnimatedSection>
      )}

      {/* WHY US */}
      <AnimatedSection direction="up">
        <section className="py-24 px-6 bg-[#071426]">
          <div className="max-w-[1280px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                {lang === 'fa' ? 'چرا پارتوسولار؟' : 'Why PartoSolar?'}
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                {lang === 'fa' 
                  ? 'پنج دلیل که توسعه‌دهندگان ما را انتخاب می‌کنند.'
                  : 'Five reasons developers choose us.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Award, titleFa: '۵۰۰+ مگاوات تحویل‌شده', titleEn: '500+ MW Delivered', descFa: 'در ۱۵+ کشور — تجربهٔ واقعی، نه فقط روی کاغذ.', descEn: 'Across 15+ countries — real experience, not just on paper.' },
                { icon: Globe, titleFa: 'دفتر در ایران و چین', titleEn: 'Offices in Iran & China', descFa: 'حضور فیزیکی، نه مجازی. تیم‌هایی که می‌توانید ببینید.', descEn: 'Physical presence, not virtual. Teams you can meet.' },
                { icon: Shield, titleFa: 'گارانتی بین‌المللی', titleEn: 'International Warranty', descFa: 'فقط برندهای Tier-1 با گارانتی معتبر جهانی.', descEn: 'Only Tier-1 brands with valid global warranties.' },
                { icon: Zap, titleFa: 'تحویل به‌موقع', titleEn: 'On-Time Delivery', descFa: 'زنجیرهٔ تأمین کنترل‌شده، بدون تأخیر.', descEn: 'Controlled supply chain, no delays.' },
                { icon: Cpu, titleFa: 'پشتیبانی فنی ۲۴/۷', titleEn: '24/7 Technical Support', descFa: 'تیم مهندسی همیشه در دسترس.', descEn: 'Engineering team always available.' },
                { icon: ArrowRight, titleFa: 'قیمت رقابتی', titleEn: 'Competitive Pricing', descFa: 'حذف واسطه = قیمت بهتر برای شما.', descEn: 'No middlemen = better pricing for you.' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-[#0a1628] rounded-2xl p-8 border border-white/5 hover:border-[#F4a261]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.4)]">
                    <div className="w-12 h-12 rounded-xl bg-[#F4a261]/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-[#F4a261]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-bold mb-3">{lang === 'fa' ? item.titleFa : item.titleEn}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{lang === 'fa' ? item.descFa : item.descEn}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA — با تصویر پس‌زمینه */}
      <AnimatedSection direction="up">
        <section className="py-24 px-6 relative overflow-hidden">
          {/* تصویر پس‌زمینه */}
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80"
              alt=""
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0a1628]/90 to-[#0a1628]" />
          </div>
          
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              {lang === 'fa' ? 'پروژهٔ بعدی شما، با اطمینان' : 'Your Next Project, With Confidence'}
            </h2>
            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              {lang === 'fa' 
                ? 'یک جلسهٔ فنی با تیم مهندسی ما ترتیب دهید — بدون تعهد، فقط برای ارزیابی.'
                : 'Schedule a technical meeting with our engineering team — no commitment, just evaluation.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-[#F4a261] text-[#0a1628] rounded-xl font-bold text-lg hover:bg-[#e09150] hover:shadow-[0_20px_40px_-10px_rgba(244,162,97,0.5)] hover:-translate-y-0.5 transition-all duration-300"
              >
                {lang === 'fa' ? 'درخواست جلسهٔ فنی' : 'Request Technical Meeting'}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href={`/${locale}/products`}
                className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white/5 text-white rounded-xl font-bold text-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                {lang === 'fa' ? 'مشاهده محصولات' : 'View Products'}
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </main>
  );
}

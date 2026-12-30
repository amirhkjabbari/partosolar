import path from "path";
import fs from "@/lib/fs";
import matter from 'gray-matter';
import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { HeroSection } from '@/components/hero/HeroSection';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import Link from 'next/link';
import { ArrowRight, Zap, Cpu, Battery, Shield, Globe, Award } from 'lucide-react';
import { getProducts, getProjects } from '@/lib/data/cms';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: 'PARTOSOLAR — POWERING TOMORROW',
    description: 'International solar energy technology and EPC company.',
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

  return (
    <div>
      <HeroSection title={heroTitle} title2={heroTitle2} subtitle={heroSubtitle} bgImages={heroBg} />

      {/* Products Highlights */}
      <AnimatedSection direction="up">
        <section style={{ background: '#071426', padding: '100px 24px' }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {lang === 'fa' ? 'راهکارهای ما' : 'Our Solutions'}
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                {lang === 'fa' 
                  ? 'تجهیزات خورشیدی Tier-1 و سیستم‌های انرژی یکپارچه برای کاربردهای مقیاس بزرگ، تجاری و صنعتی.'
                  : 'Tier-1 solar equipment and integrated energy systems for large-scale, commercial, and industrial applications.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#0a1628] rounded-xl p-8 border border-white/5 hover:border-[#F4a261]/30 transition">
                <div className="w-12 h-12 bg-[#F4a261]/10 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-[#F4a261]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {lang === 'fa' ? 'پنل خورشیدی' : 'Solar Panels'}
                </h3>
                <p className="text-gray-400 text-sm">
                  {lang === 'fa' 
                    ? 'ماژول‌های Tier-1 monocristalline، TOPCon و دوطرفه.'
                    : 'Tier-1 monocrystalline, TOPCon, and bifacial modules.'}
                </p>
              </div>

              <div className="bg-[#0a1628] rounded-xl p-8 border border-white/5 hover:border-[#F4a261]/30 transition">
                <div className="w-12 h-12 bg-[#F4a261]/10 rounded-lg flex items-center justify-center mb-6">
                  <Cpu className="w-6 h-6 text-[#F4a261]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {lang === 'fa' ? 'اینورتر' : 'Inverters'}
                </h3>
                <p className="text-gray-400 text-sm">
                  {lang === 'fa' 
                    ? 'راهکارهای String، مرکزی و هیبریدی.'
                    : 'String, central, and hybrid inverter solutions.'}
                </p>
              </div>

              <div className="bg-[#0a1628] rounded-xl p-8 border border-white/5 hover:border-[#F4a261]/30 transition">
                <div className="w-12 h-12 bg-[#F4a261]/10 rounded-lg flex items-center justify-center mb-6">
                  <Battery className="w-6 h-6 text-[#F4a261]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {lang === 'fa' ? 'ذخیره‌سازی باتری' : 'Battery Storage'}
                </h3>
                <p className="text-gray-400 text-sm">
                  {lang === 'fa' 
                    ? 'رک‌های LiFePO4 و BESS کانتینری.'
                    : 'LiFePO4 racks and containerized BESS.'}
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link href={`/${locale}/products`} className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4a261] text-[#0a1628] rounded-lg font-bold hover:bg-[#e09150] transition">
                {lang === 'fa' ? 'مشاهده جزئیات' : 'View Details'}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Stats */}
      <AnimatedSection direction="up">
        <section className="py-20 px-6 bg-gradient-to-b from-[#071426] to-[#0a1628]">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#F4a261] mb-2">+20</div>
              <div className="text-gray-400 text-sm">{lang === 'fa' ? 'سال تجربه' : 'Years Experience'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#F4a261] mb-2">+15</div>
              <div className="text-gray-400 text-sm">{lang === 'fa' ? 'کشور تحت پوشش' : 'Countries'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#F4a261] mb-2">+40</div>
              <div className="text-gray-400 text-sm">{lang === 'fa' ? 'پروژه تکمیل‌شده' : 'Projects Completed'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#F4a261] mb-2">+500</div>
              <div className="text-gray-400 text-sm">{lang === 'fa' ? 'مگاوات تحویل‌شده' : 'MW Delivered'}</div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why Choose Us */}
      <AnimatedSection direction="up">
        <section className="py-20 px-6 bg-[#0a1628]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {lang === 'fa' ? 'مهندسی انرژی. ساختن آینده.' : 'Engineering Energy. Building the Future.'}
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto">
                {lang === 'fa' 
                  ? 'پارتوسولار یک شرکت فناوری‌محور انرژی خورشیدی است که در EPC نیروگاه‌های فتوولتائیک مقیاس بزرگ تخصص دارد.'
                  : 'PartoSolar is a technology-driven solar energy company specializing in large-scale photovoltaic EPC projects.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#071426] rounded-xl p-8 border border-white/5">
                <Award className="w-8 h-8 text-[#F4a261] mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">Proven Track Record</h3>
                <p className="text-gray-400 text-sm">500+ MW delivered across 15+ countries.</p>
              </div>

              <div className="bg-[#071426] rounded-xl p-8 border border-white/5">
                <Shield className="w-8 h-8 text-[#F4a261] mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">Quality First</h3>
                <p className="text-gray-400 text-sm">Tier-1 equipment with full traceability and warranties.</p>
              </div>

              <div className="bg-[#071426] rounded-xl p-8 border border-white/5">
                <Globe className="w-8 h-8 text-[#F4a261] mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">Global Reach</h3>
                <p className="text-gray-400 text-sm">Operations across Middle East, Asia Pacific, and Europe.</p>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection direction="up">
        <section className="py-20 px-6 bg-gradient-to-b from-[#0a1628] to-[#071426]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {lang === 'fa' ? 'بیایید چیزی چشمگیر بسازیم' : 'Let\'s Build Something Remarkable'}
            </h2>
            <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
              {lang === 'fa' 
                ? 'چه در حال برنامه‌ریزی برای یک نیروگاه خورشیدی مقیاس بزرگ باشید و چه به پشتیبانی تأمین نیاز دارید، تیم مهندسی ما آماده کمک است.'
                : 'Whether planning a large-scale solar farm or need supply support, our engineering team is ready to help.'}
            </p>
            <Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 px-10 py-5 bg-[#F4a261] text-[#0a1628] rounded-lg font-bold text-lg hover:bg-[#e09150] transition">
              {lang === 'fa' ? 'شروع پروژه شما' : 'Start Your Project'}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}

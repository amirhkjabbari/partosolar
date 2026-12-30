import Link from 'next/link';
import { 
  Sun, Wind, BatteryCharging, Zap, 
  PencilRuler, Factory, ShieldCheck, Ship, TrainFront, FileCheck, Wrench, Activity,
  Award, Globe, HardHat, Users, Shield
} from 'lucide-react';

async function getAboutData() {
  try {
    const q = encodeURIComponent('*[_type == "about"][0] { ..., "image": image.asset->url }');
    const res = await fetch('https://kokl0hfk.api.sanity.io/v2024-01-01/data/query/production?query=' + q, { cache: 'no-store' });
    const json = await res.json();
    return json.result;
  } catch (e) { return null; }
}

export default async function AboutPage({ params }: { params: { locale: string } }) {
  const locale = params.locale;
  const a = await getAboutData();
  const rtl = locale === 'fa';
  const lang = locale === 'fa' ? 'fa' : 'en';

  const heroTitle = (lang === 'fa' ? a?.hero_title_fa : a?.hero_title_en) || (lang === 'fa' ? 'مهندسی انریهای پاک' : 'Clean Energy Engineering');
  const heroSubtitle = (lang === 'fa' ? a?.hero_subtitle_fa : a?.hero_subtitle_en) || (lang === 'fa' ? 'شریک بینالمللی شما در طراحی تأمین و ساخت نیروگاههای تجدیدپذیر — خورشیدی بادی و هیبرید' : 'Your international partner in designing, supplying and building renewable power plants');
  const storyTitle = (lang === 'fa' ? a?.story_title_fa : a?.story_title_en) || (lang === 'fa' ? 'داستان ما' : 'Our Story');
  const story = (lang === 'fa' ? a?.story_fa : a?.story_en) || (lang === 'fa' ? 'پارتوسولار یک شرکت مهندسی تأمین و ساخت (EPC) در حوزهٔ انریهای تجدیدپذیر است که با بیش از دو دهه تجربه پروههای خورشیدی بادی و هیبرید را در خاورمیانه آسیا و اروپا اجرا کرده است.\n\nما فقط تأمینکنندهٔ تجهیزات نیستیم — شریک پروهٔ شما هستیم. از اولین نقشهٔ سایت تا آخرین کابل اتصال به شبکه تمام مراحل را با یک تیم واحد و یک استاندارد کیفیت مدیریت میکنیم.\n\nدفاتر ما در تهران قزوین و ییوو (چین) فاصلهٔ بین کارخانه و سایت پروه را به حداقل میرساند و زنجیرهٔ تأمین را بدون واسطه کنترل میکند.' : 'PartoSolar is an EPC company in renewable energy with over two decades of experience delivering solar, wind and hybrid projects across the Middle East, Asia and Europe.');
  const missionTitle = (lang === 'fa' ? a?.mission_title_fa : a?.mission_title_en) || (lang === 'fa' ? 'مأموریت ما' : 'Our Mission');
  const mission = (lang === 'fa' ? a?.mission_fa : a?.mission_en) || (lang === 'fa' ? 'ارائهٔ راهکارهای انری پاک با کیفیت Tier-1 قیمت رقابتی و تحویل بهموقع — برای پروههایی که بودجه و زمان در آنها حرف اول را میزند.' : 'Delivering Tier-1 clean energy solutions with competitive pricing and on-time delivery.');
  const visionTitle = (lang === 'fa' ? a?.vision_title_fa : a?.vision_title_en) || (lang === 'fa' ? 'چشمانداز ما' : 'Our Vision');
  const vision = (lang === 'fa' ? a?.vision_fa : a?.vision_en) || (lang === 'fa' ? 'تبدیل شدن به مرجع مورد اعتماد توسعهدهندگان سرمایهگذاران و پیمانکاران در منطقه.' : 'Becoming the trusted reference for developers, investors and contractors in the region.');

  const supplyChain = [
    { icon: PencilRuler, titleFa: 'طراحی و مهندسی', titleEn: 'Design & Engineering', textFa: 'نقشهٔ سایت چیدمان آرایه یا توربینها محاسبات الکتریکی و انتخاب تجهیزات — بر اساس اقلیم باد تابش و شبکهٔ محل پروه.', textEn: 'Site planning, array or turbine layout, electrical calculations and equipment selection based on local climate and grid.' },
    { icon: Factory, titleFa: 'تأمین از چین', titleEn: 'Sourcing from China', textFa: 'همکاری مستقیم با کارخانههای Tier-1. پنل خورشیدی توربین بادی اینورتر استراکچر و سیستمهای ذخیرهسازی — همه از منبع اصلی.', textEn: 'Direct partnership with Tier-1 factories. Solar panels, wind turbines, inverters, structures and storage — all from the source.' },
    { icon: ShieldCheck, titleFa: 'کنترل کیفیت', titleEn: 'Quality Control', textFa: 'بازرسی قبل از ارسال در کارخانه. هر محموله قبل از بارگذاری تأیید میشود.', textEn: 'Pre-shipment inspection at the factory. Every shipment approved before loading.' },
    { icon: Ship, titleFa: 'حملونقل بینالمللی', titleEn: 'International Transport', textFa: 'دریایی: بندر چین → بندرعباس → ریل یا جاده به سایت. ریلی: از طریق آسیای مرکزی → سرخس یا اینچهبرون → سایت.', textEn: 'Sea: China port → Bandar Abbas → rail or truck to site. Rail: via Central Asia → Sarakhs or Incheh Borun → site.' },
    { icon: FileCheck, titleFa: 'ترخیص و تحویل', titleEn: 'Clearance & Delivery', textFa: 'تیم ما در ایران فرآیند گمرک ترخیص و حمل تا سایت را مدیریت میکند.', textEn: 'Our team in Iran manages customs, clearance and delivery to site.' },
    { icon: Wrench, titleFa: 'نصب و راهاندازی', titleEn: 'Installation & Commissioning', textFa: 'تیمهای فنی مجرب نظارت مهندسی تست و کمیسیونینگ.', textEn: 'Experienced technical teams, engineering supervision, testing and commissioning.' },
    { icon: Activity, titleFa: 'بهرهبرداری و نگهداری', titleEn: 'Operation & Maintenance', textFa: 'پشتیبانی پس از تحویل مانیتورینگ عملکرد و خدمات دورهای.', textEn: 'Post-delivery support, performance monitoring and periodic services.' },
  ];

  const specialties = [
    { icon: Sun, titleFa: 'انری خورشیدی', titleEn: 'Solar Energy', textFa: 'نیروگاههای فتوولتائیک مقیاس بزرگ پشتبامی و شناور. پنلهای Monocrystalline TOPCon و Bifacial.', textEn: 'Utility-scale, rooftop and floating PV plants. Monocrystalline, TOPCon and Bifacial modules.' },
    { icon: Wind, titleFa: 'انری بادی', titleEn: 'Wind Energy', textFa: 'توربینهای بادی افقی و عمودی از مقیاس کوچک تا مزارع بادی چند مگاواتی.', textEn: 'Horizontal and vertical wind turbines, from small scale to multi-MW wind farms.' },
    { icon: BatteryCharging, titleFa: 'ذخیرهسازی انری', titleEn: 'Energy Storage', textFa: 'سیستمهای BESS کانتینری باتریهای LiFePO4 و راهکارهای هیبرید برای پایداری شبکه.', textEn: 'Containerized BESS, LiFePO4 batteries and hybrid solutions for grid stability.' },
    { icon: Zap, titleFa: 'راهکارهای هیبرید', titleEn: 'Hybrid Solutions', textFa: 'ترکیب خورشید + باد + ذخیرهسازی — برای پروههایی که به پایداری ۲۴ ساعته نیاز دارند.', textEn: 'Solar + wind + storage combination for projects requiring 24/7 stability.' },
  ];

  const stats = [
    { value: '+20', labelFa: 'سال تجربه در انریهای تجدیدپذیر', labelEn: 'Years in Renewable Energy' },
    { value: '+15', labelFa: 'کشور تحت پوشش', labelEn: 'Countries Covered' },
    { value: '+40', labelFa: 'پروهٔ تکمیلشده', labelEn: 'Projects Completed' },
    { value: '+500', labelFa: 'مگاوات تحویلشده', labelEn: 'MW Delivered' },
  ];

  const whyUs = [
    { icon: Award, titleFa: 'تجربهٔ واقعی نه فقط روی کاغذ', titleEn: 'Real Experience, Not Just on Paper', textFa: 'بیش از ۵۰۰ مگاوات پروهٔ تحویلشده در ۱۵+ کشور.', textEn: '500+ MW delivered across 15+ countries.' },
    { icon: Factory, titleFa: 'دسترسی مستقیم به کارخانه', titleEn: 'Direct Factory Access', textFa: 'دفتر ما در ییوو یعنی حذف واسطه. قیمت بهتر زمان تحویل کوتاهتر کنترل کیفیت واقعی.', textEn: 'Our Yiwu office means no middlemen. Better pricing, shorter lead times, real QC.' },
    { icon: Users, titleFa: 'یک مسئول از ابتدا تا انتها', titleEn: 'One Owner, Start to Finish', textFa: 'به جای هماهنگی با دهها تأمینکننده یک تیم واحد مسئول کل پروه است.', textEn: 'Instead of coordinating dozens of suppliers, one team owns the whole project.' },
    { icon: Shield, titleFa: 'تجهیزات Tier-1 با گارانتی معتبر', titleEn: 'Tier-1 Equipment with Valid Warranties', textFa: 'فقط با برندهایی کار میکنیم که گارانتی بینالمللی دارند.', textEn: 'We only work with brands that carry international warranties.' },
    { icon: Globe, titleFa: 'حضور فیزیکی در ایران و چین', titleEn: 'Physical Presence in Iran & China', textFa: 'دو دفتر واقعی با تیمهای فنی که میتوانید ببینید و ملاقات کنید.', textEn: 'Two real offices with technical teams you can meet in person.' },
  ];

  return (
    <main className="min-h-screen bg-[#0a1628] text-white" dir={rtl ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        {a?.image && <img src={a.image} alt={heroTitle} className="absolute inset-0 w-full h-full object-cover opacity-40" />}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/60 via-[#0a1628]/80 to-[#0a1628]" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#F4a261]/30 rounded-full text-[#F4a261] text-sm mb-6">
            <Globe className="w-4 h-4" />
            {lang === 'fa' ? 'INTERNATIONAL SOLAR EPC' : 'بینالمللی'}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">{heroTitle}</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">{heroSubtitle}</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#F4a261]">{storyTitle}</h2>
          <div className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">{story}</div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6 bg-[#071426]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#0a1628] rounded-xl p-8 border border-white/5">
            <h3 className="text-2xl font-bold mb-4 text-[#F4a261]">{missionTitle}</h3>
            <p className="text-gray-300 leading-relaxed">{mission}</p>
          </div>
          <div className="bg-[#0a1628] rounded-xl p-8 border border-white/5">
            <h3 className="text-2xl font-bold mb-4 text-[#F4a261]">{visionTitle}</h3>
            <p className="text-gray-300 leading-relaxed">{vision}</p>
          </div>
        </div>
      </section>

      {/* Supply Chain */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {lang === 'fa' ? 'زنجیرهٔ تأمین کامل' : 'Complete Supply Chain'}
            </h2>
            <p className="text-gray-400 text-lg">
              {lang === 'fa' ? 'از صفر تا صد با یک تیم واحد' : 'From zero to hundred, with one team'}
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-[#F4a261]/20" />
            <div className="space-y-12">
              {supplyChain.map((item, idx) => {
                const Icon = item.icon;
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className={`${rtl ? (isEven ? 'md:order-2' : '') : (isEven ? '' : 'md:order-2')}`}>
                      <div className="bg-[#071426] rounded-xl p-8 border border-white/5 hover:border-[#F4a261]/30 transition">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-lg bg-[#F4a261]/10 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-[#F4a261]" strokeWidth={1.5} />
                          </div>
                          <span className="text-[#F4a261]/60 text-sm font-mono">0{idx + 1}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3">{lang === 'fa' ? item.titleFa : item.titleEn}</h3>
                        <p className="text-gray-400 leading-relaxed">{lang === 'fa' ? item.textFa : item.textEn}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-[#F4a261] border-4 border-[#0a1628] relative z-10" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-20 px-6 bg-[#071426]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {lang === 'fa' ? 'حوزههای تخصصی' : 'Areas of Expertise'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialties.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-[#0a1628] rounded-xl p-6 border border-white/5 hover:border-[#F4a261]/30 transition group">
                  <div className="w-14 h-14 rounded-xl bg-[#F4a261]/10 flex items-center justify-center mb-5 group-hover:bg-[#F4a261]/20 transition">
                    <Icon className="w-7 h-7 text-[#F4a261]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{lang === 'fa' ? item.titleFa : item.titleEn}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{lang === 'fa' ? item.textFa : item.textEn}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#F4a261] mb-2">{stat.value}</div>
              <div className="text-gray-400 text-sm">{lang === 'fa' ? stat.labelFa : stat.labelEn}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 px-6 bg-[#071426]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {lang === 'fa' ? 'چرا پارتوسولار' : 'Why PartoSolar?'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-[#0a1628] rounded-xl p-6 border border-white/5">
                  <Icon className="w-8 h-8 text-[#F4a261] mb-4" strokeWidth={1.5} />
                  <h3 className="text-lg font-bold mb-3">{lang === 'fa' ? item.titleFa : item.titleEn}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{lang === 'fa' ? item.textFa : item.textEn}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {lang === 'fa' ? 'پروهٔ بعدی شما با اطمینان' : 'Your Next Project, With Confidence'}
          </h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg">
            {lang === 'fa' 
              ? 'اگر در حال بررسی تأمینکننده برای پروهٔ تجدیدپذیر خود هستید — خورشیدی بادی یا هیبرید — یک جلسهٔ فنی با تیم مهندسی ما ترتیب دهید.'
              : 'If you are evaluating a supplier for your renewable project — solar, wind or hybrid — schedule a technical meeting with our engineering team.'}
          </p>
          <Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 px-10 py-5 bg-[#F4a261] text-[#0a1628] rounded-lg font-bold text-lg hover:bg-[#e09150] transition">
            {lang === 'fa' ? 'درخواست جلسهٔ فنی' : 'Request Technical Meeting'}
          </Link>
        </div>
      </section>
    </main>
  );
}

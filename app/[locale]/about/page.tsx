import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

async function getAboutData() {
  try {
    const q = encodeURIComponent('*[_type == "about"][0]');
    const res = await fetch('https://kokl0hfk.api.sanity.io/v2024-01-01/data/query/production?query=' + q, { cache: 'no-store' });
    const json = await res.json();
    return json.result;
  } catch (e) { return null; }
}

export async function AboutPage({ params }: { params: { locale: string } }) {
  const locale = params.locale;
  const a = await getAboutData();
  const rtl = locale === 'fa';
  const lang = locale === 'fa' ? 'fa' : 'en';

  const heroTitle = (lang === 'fa' ? a?.hero_title_fa : a?.hero_title_en) || (lang === 'fa' ? 'درباره ما' : 'About Us');
  const heroSubtitle = (lang === 'fa' ? a?.hero_subtitle_fa : a?.hero_subtitle_en) || (lang === 'fa' ? 'شریک مطمئن شما در انرژی پاک' : 'Your Trusted Partner in Clean Energy');
  const storyTitle = (lang === 'fa' ? a?.story_title_fa : a?.story_title_en) || (lang === 'fa' ? 'داستان ما' : 'Our Story');
  const story = (lang === 'fa' ? a?.story_fa : a?.story_en) || (lang === 'fa' ? 'پارتوسولار با هدف ارائه راهکارهای پایدار انرژی خورشیدی تأسیس شد.' : 'PartoSolar was founded to deliver sustainable solar energy solutions.');
  const missionTitle = (lang === 'fa' ? a?.mission_title_fa : a?.mission_title_en) || (lang === 'fa' ? 'مأموریت ما' : 'Our Mission');
  const mission = (lang === 'fa' ? a?.mission_fa : a?.mission_en) || (lang === 'fa' ? 'تأمین انرژی پاک و مقرون‌به‌صرفه برای همه.' : 'Providing clean and affordable energy for everyone.');
  const visionTitle = (lang === 'fa' ? a?.vision_title_fa : a?.vision_title_en) || (lang === 'fa' ? 'چشم‌انداز ما' : 'Our Vision');
  const vision = (lang === 'fa' ? a?.vision_fa : a?.vision_en) || (lang === 'fa' ? 'دنیایی powered by انرژی خورشیدی.' : 'A world powered by solar energy.');
  const valuesTitle = (lang === 'fa' ? a?.values_title_fa : a?.values_title_en) || (lang === 'fa' ? 'ارزش‌های ما' : 'Our Values');
  const values = a?.values || [
    { title_en: 'Quality', title_fa: 'کیفیت', description_en: 'Highest standards', description_fa: 'بالاترین استانداردها' },
    { title_en: 'Innovation', title_fa: 'نوآوری', description_en: 'Cutting-edge tech', description_fa: 'فناوری پیشرفته' },
    { title_en: 'Sustainability', title_fa: 'پایداری', description_en: 'Green future', description_fa: 'آینده سبز' },
  ];

  return (
    <main className="min-h-screen bg-[#0a1628] text-white pt-32 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{heroTitle}</h1>
          <p className="text-xl text-[#f4a261]">{heroSubtitle}</p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-[#f4a261]">{storyTitle}</h2>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">{story}</p>
          </div>
          {a?.image && (
            <div>
              <img src={a.image} alt={heroTitle} className="w-full h-80 object-cover rounded-xl" />
            </div>
          )}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#1a2a44] rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4 text-[#f4a261]">{missionTitle}</h2>
            <p className="text-gray-300 leading-relaxed">{mission}</p>
          </div>
          <div className="bg-[#1a2a44] rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4 text-[#f4a261]">{visionTitle}</h2>
            <p className="text-gray-300 leading-relaxed">{vision}</p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8 text-center text-[#f4a261]">{valuesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v: any, i: number) => (
              <div key={i} className="bg-[#1a2a44] rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold mb-2 text-white">{lang === 'fa' ? v.title_fa : v.title_en}</h3>
                <p className="text-gray-400 text-sm">{lang === 'fa' ? v.description_fa : v.description_en}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href={`/${locale}/contact`} className="inline-block px-8 py-4 bg-[#f4a261] text-black rounded-lg font-bold hover:bg-[#e09150] transition">
            {lang === 'fa' ? 'تماس با ما' : 'Contact Us'}
          </Link>
        </div>
      </div>
    </main>
  );
}

export default AboutPage;

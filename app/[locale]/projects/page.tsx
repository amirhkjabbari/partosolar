import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { Locale } from '@/lib/i18n/config';
import { projects as hardcodedProjects } from '@/lib/data/projects';
import { getProjects } from '@/lib/data/cms';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';
import { MapPin, Zap, Layers, Cpu, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

interface Props {
  params: { locale: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dict = await getDictionary(params.locale as Locale);
  return {
    title: `PARTOSOLAR — ${dict.projects.title}`,
    description: dict.projects.subtitle,
  };
}

export default async function ProjectsPage({ params }: Props) {
  const dict = await getDictionary(params.locale as Locale);
  const locale = params.locale as Locale;
  const lang = locale as 'en' | 'fa';
  const cmsProjects = getProjects();
  const projects = cmsProjects.length > 0 ? cmsProjects : hardcodedProjects;

  const statusColors = {
    completed: 'bg-green-500/20 text-green-400 border-green-500/30',
    'in-progress': 'bg-brand-blue/20 text-brand-blue border-brand-blue/30',
    planned: 'bg-brand-gold/20 text-brand-gold border-brand-gold/30',
  };

  const statusLabels: Record<string, { en: string; fa: string }> = {
    completed: { en: 'Completed', fa: 'تکمیل‌شده' },
    'in-progress': { en: 'In Progress', fa: 'در حال اجرا' },
    planned: { en: 'Planned', fa: 'برنامه‌ریزی‌شده' },
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-gradient-to-b from-brand-bg to-brand-bg-alt overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <SectionTitle
            eyebrow={dict.projects.title}
            title={dict.projects.title}
            subtitle={dict.projects.subtitle}
          />
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <div
                key={project.slug}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-brand-bg-alt to-brand-bg border border-white/5 hover:border-brand-gold/40 transition-all"
              >
                {/* Image area */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-blue/10 to-brand-bg">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-brand-gold/10 blur-3xl rounded-full" />
                      {project.image ? (
            <img
              src={project.image}
              alt={project.name[lang]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <Zap className="relative w-24 h-24 text-brand-gold/60" strokeWidth={1.5} />
          )}
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full border ${statusColors[project.status]}`}>
                      {statusLabels[project.status][lang]}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                    {project.name[lang]}
                  </h3>
                  <p className="text-sm text-brand-gray/70 leading-relaxed mb-5">
                    {project.description[lang]}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-brand-gray/50 mb-1">
                        <Zap className="w-3 h-3" />
                        {dict.projects.capacity}
                      </div>
                      <div className="text-sm font-bold text-white">{project.capacity}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-brand-gray/50 mb-1">
                        <MapPin className="w-3 h-3" />
                        {dict.projects.location}
                      </div>
                      <div className="text-sm font-bold text-white">{project.location[lang]}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-brand-gray/50 mb-1">
                        <Layers className="w-3 h-3" />
                        {dict.projects.type}
                      </div>
                      <div className="text-sm font-bold text-white">{project.type[lang]}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-brand-gray/50 mb-1">
                        <Cpu className="w-3 h-3" />
                        {dict.projects.technology}
                      </div>
                      <div className="text-sm font-bold text-white">{project.technology[lang]}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 bg-gradient-to-br from-brand-bg-alt to-brand-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            {dict.contact.title}
          </h2>
          <p className="text-brand-gray/70 mb-10 max-w-2xl mx-auto">
            {dict.contact.subtitle}
          </p>
          <Button href={`/${locale}/contact`} size="lg">
            {dict.epc.cta}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
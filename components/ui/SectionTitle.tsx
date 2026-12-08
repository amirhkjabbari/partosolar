interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({ eyebrow, title, subtitle, align = 'center' }: Props) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} mb-12 md:mb-16 animate-fade-in-up`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="w-8 h-px bg-brand-gold" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">
            {eyebrow}
          </span>
          <span className="w-8 h-px bg-brand-gold" />
        </div>
      )}
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-brand-gray/70 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

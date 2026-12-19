const fs = require('fs');
let c = fs.readFileSync('app/[locale]/contact/page.tsx', 'utf-8');

// Find the Office locations section and replace it
const officeSectionStart = c.indexOf('{/* Office locations */}');
const servingSectionEnd = c.indexOf('{/* CTA */}', officeSectionStart);

if (officeSectionStart >= 0 && servingSectionEnd >= 0) {
  const newSection = `{/* Office locations */}
      <section className="relative py-24 bg-brand-bg-alt">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-brand-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">{lang === 'fa' ? 'حضور جهانی' : 'Global Presence'}</span>
            <span className="w-8 h-px bg-brand-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-4">
            {lang === 'fa' ? 'پاسخگویی به مشتریان در سراسر جهان' : 'Serving Clients Worldwide'}
          </h2>
          <p className="text-brand-gray/70 text-center mb-12 max-w-2xl mx-auto">
            {lang === 'fa' ? 'از خاورمیانه تا آسیا-اقیانوسیه، تیم‌های مهندسی ما راه‌حل‌های خورشیدی را در مرزهای مختلف ارائه می‌دهند.' : 'From the Middle East to Asia Pacific, our engineering teams deliver solar solutions across borders.'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cms.offices.map((office, i) => (
              <div key={i} className="group rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-8 hover:border-brand-gold/30 transition-all duration-300">
                <div className="text-5xl font-black text-brand-gold mb-4">{office.flag}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{office.city[lang]}</h3>
                <p className="text-brand-gray/70 mb-6">{office.role[lang]}</p>
                {office.address && office.address[lang] && (
                  <p className="text-sm text-brand-gray/60 mb-4">{office.address[lang]}</p>
                )}
                {office.phone && (
                  <a href={\`tel:\${office.phone.replace(/\\s/g, '')}\`} className="flex items-center gap-2 text-sm text-brand-gray/70 hover:text-brand-gold transition-colors mb-2">
                    <span className="text-brand-gold">📞</span>
                    <span>{office.phone}</span>
                  </a>
                )}
                {office.whatsapp && (
                  <a href={\`https://wa.me/\${office.whatsapp.replace(/[^0-9]/g, '')}\`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-brand-gray/70 hover:text-green-400 transition-colors mb-2">
                    <span className="text-green-400">💬</span>
                    <span>{office.whatsapp}</span>
                  </a>
                )}
                {office.email && (
                  <a href={\`mailto:\${office.email}\`} className="flex items-center gap-2 text-sm text-brand-gray/70 hover:text-brand-gold transition-colors mb-2">
                    <span className="text-brand-gold">✉️</span>
                    <span>{office.email}</span>
                  </a>
                )}
                {office.working_hours && (
                  <p className="text-xs text-brand-gray/50 mt-4 pt-4 border-t border-white/5">{office.working_hours}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

`;

  c = c.substring(0, officeSectionStart) + newSection + c.substring(servingSectionEnd);
  console.log('OK Office locations section replaced with CMS data');
} else {
  console.log('ERROR: sections not found');
}

fs.writeFileSync('app/[locale]/contact/page.tsx', c, 'utf-8');
console.log('DONE');

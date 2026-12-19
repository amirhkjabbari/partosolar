const fs = require('fs');

// ??? 1) Navbar.tsx ???
let navbar = fs.readFileSync('components/Layout/Navbar.tsx', 'utf-8');

const oldNavbarLogo = /\/\* Logo \*\/\s*<Link href=\{`\/\$\{locale\}`\} className=\{`flex items-center gap-2 group \$\{rtl \? 'flex-row-reverse' : ''\}`\}>\s*<div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-brand-gold to-brand-blue flex items-center justify-center glow-gold">\s*<Sun className="w-5 h-5 text-brand-bg" strokeWidth=\{2\.5\} \/>\s*<\/div>\s*<div className=\{`flex flex-col leading-none \$\{rtl \? 'items-end' : ''\}`\}>\s*<span className="text-lg font-extrabold tracking-tight text-white">\s*PARTO<span className="text-gradient-gold">SOLAR<\/span>\s*<\/span>\s*<span className="text-\[9px\] uppercase tracking-\[0\.2em\] text-brand-gray\/70">\s*Energy Engineering\s*<\/span>\s*<\/div>\s*<\/Link>/s;

const newNavbarLogo = `{/* Logo */}
          <Link href={\`/\${locale}\`} className={\`flex items-center gap-2 group \${rtl ? 'flex-row-reverse' : ''}\`}>
            <img
              src="/logo.png"
              alt="PartoSolar"
              className="h-10 w-auto object-contain"
            />
          </Link>`;

if (oldNavbarLogo.test(navbar)) {
  navbar = navbar.replace(oldNavbarLogo, newNavbarLogo);
  fs.writeFileSync('components/Layout/Navbar.tsx', navbar);
  console.log('? Navbar.tsx updated');
} else {
  console.log('?? Navbar logo pattern not found');
}

// ??? 2) Footer.tsx ???
let footer = fs.readFileSync('components/Layout/Footer.tsx', 'utf-8');

const oldFooterLogo = /\/\* Brand \*\/\s*<div className="md:col-span-1">\s*<div className=\{`flex items-center gap-2 mb-4 \$\{rtl \? 'flex-row-reverse' : ''\}`\}>\s*<div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-gold to-brand-blue flex items-center justify-center">\s*<Sun className="w-5 h-5 text-brand-bg" strokeWidth=\{2\.5\} \/>\s*<\/div>\s*<span className=\{`text-lg font-extrabold text-white \$\{rtl \? 'flex-row-reverse' : ''\}`\}>\s*PARTO<span className="text-gradient-gold">SOLAR<\/span>\s*<\/span>\s*<\/div>\s*<p className=\{`text-sm text-brand-gray\/60 leading-relaxed \$\{rtl \? 'text-right' : ''\}`\}>\s*\{t\('tagline'\)\}\s*<\/p>\s*<\/div>/s;

const newFooterLogo = `{/* Brand */}
        <div className="md:col-span-1">
          <div className={\`flex items-center gap-2 mb-4 \${rtl ? 'flex-row-reverse' : ''}\`}>
            <img
              src="/logo.png"
              alt="PartoSolar"
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className={\`text-sm text-brand-gray/60 leading-relaxed \${rtl ? 'text-right' : ''}\`}>
            {t('tagline')}
          </p>
        </div>`;

if (oldFooterLogo.test(footer)) {
  footer = footer.replace(oldFooterLogo, newFooterLogo);
  fs.writeFileSync('components/Layout/Footer.tsx', footer);
  console.log('? Footer.tsx updated');
} else {
  console.log('?? Footer logo pattern not found');
}

// ??? 3) Loader.tsx ???
let loader = fs.readFileSync('components/ui/Loader.tsx', 'utf-8');

if (loader.includes('<Sun') || loader.includes('PARTO')) {
  loader = loader.replace(/<Sun[^>]*\/>/g, '<img src="/logo.png" alt="PartoSolar" className="w-16 h-16 object-contain" />');
  fs.writeFileSync('components/ui/Loader.tsx', loader);
  console.log('? Loader.tsx updated');
} else {
  console.log('?? Loader.tsx does not contain logo');
}

// ??? 4) Favicon ???
if (fs.existsSync('logo.png')) {
  fs.copyFileSync('logo.png', 'public/favicon.ico');
  console.log('? Favicon updated');
} else {
  console.log('?? logo.png not found in root - skip favicon');
}

console.log('\nDONE');

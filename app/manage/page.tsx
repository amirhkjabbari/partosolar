import Link from "next/link";

const pages = [
  { name: "Home", slug: "home", icon: "🏠" },
  { name: "About", slug: "about", icon: "ℹ️" },
  { name: "Products", slug: "products", icon: "📦", custom: true },
  { name: "Projects", slug: "projects", icon: "🏗️", custom: true },
  { name: "EPC", slug: "epc", icon: "⚡" },
  { name: "Contact", slug: "contact", icon: "📞" },
];

export default function ManageDashboard() {
  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">مدیریت سایت</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((p) => (
            <Link key={p.slug} href={p.custom ? "/manage/" + p.slug : "/manage/edit/" + p.slug} className="block p-6 bg-[#1a2a44] rounded-lg hover:bg-[#2a3a54] transition-colors">
              <div className="text-4xl mb-3">{p.icon}</div>
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-sm text-gray-400 mt-2">
                {p.custom ? "مدیریت " + p.name : "ویرایش صفحه " + p.name}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/manage/new" className="inline-block px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold">➕ ساخت صفحه جدید</Link>
        </div>
      </div>
    </div>
  );
}
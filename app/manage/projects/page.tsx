"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProjectsManage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/projects").then((r) => r.json()).then((j) => {
      setProjects(j.projects || []);
      setLoading(false);
    });
  }, []);

  const del = async (slug: string) => {
    if (!confirm("Delete this project?")) return;
    await fetch("/api/admin/projects/" + slug, { method: "DELETE" });
    setProjects(projects.filter((p) => p.slug !== slug));
  };

  if (loading) return <div className="min-h-screen bg-[#0a1628] text-white p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">مدیریت پروژه‌ها</h1>
          <Link href="/manage/projects/new" className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded font-semibold">+ افزودن پروژه</Link>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-20 text-gray-400">هنوز پروژه‌ای اضافه نشده است</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.slug} className="bg-[#1a2a44] rounded-lg overflow-hidden">
                {p.images && p.images[0] && <img src={p.images[0].src} alt="" className="w-full h-48 object-cover" />}
                <div className="p-4">
                  <h3 className="text-xl font-bold mb-2">{p.name?.fa || p.name?.en || p.slug}</h3>
                  <p className="text-sm text-gray-400 mb-1">{p.location?.fa || p.location?.en || ""}</p>
                  <p className="text-sm text-gray-400 mb-4">{p.year} • <span dir="ltr">{p.capacity}</span></p>
                  <div className="flex gap-2">
                    <Link href={"/manage/projects/" + p.slug} className="flex-1 px-4 py-2 bg-[#f4a261] text-black rounded text-center font-semibold">ویرایش</Link>
                    <button onClick={() => del(p.slug)} className="px-4 py-2 bg-red-600 rounded">حذف</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <button onClick={() => router.push("/manage")} className="mt-8 text-gray-400 hover:text-white">← بازگشت به داشبورد</button>
      </div>
    </div>
  );
}
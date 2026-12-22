"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FieldRenderer } from "@/components/admin/Fields";

export default function NewProject() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: { en: "", fa: "" },
    slug: "",
    location: { en: "", fa: "" },
    year: "",
    capacity: "",
    type: "",
    description: { en: "", fa: "" },
    images: [],
    status: "completed",
    featured: false,
  });
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const j = await res.json();
    if (j.success) {
      setMsg("✅ Project created!");
      setTimeout(() => router.push("/manage/projects"), 1500);
    } else {
      setMsg("❌ " + j.error);
    }
  };

  const inp = "w-full px-3 py-2 bg-[#1a2a44] rounded border border-gray-600 text-white";

  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">افزودن پروژه جدید</h1>
        {msg && <div className="mb-4 p-3 bg-[#1a2a44] rounded">{msg}</div>}
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">نام پروژه</label>
            <div className="space-y-2">
              <input dir="ltr" className={inp} placeholder="English name" value={form.name.en} onChange={(e) => setForm({ ...form, name: { ...form.name, en: e.target.value } })} />
              <input dir="rtl" className={inp} placeholder="نام فارسی" value={form.name.fa} onChange={(e) => setForm({ ...form, name: { ...form.name, fa: e.target.value } })} />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Slug (URL)</label>
            <input className={inp} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="tehran-solar-farm" required />
          </div>

          <div>
            <label className="block text-sm mb-2">مکان</label>
            <div className="space-y-2">
              <input dir="ltr" className={inp} placeholder="Location (English)" value={form.location.en} onChange={(e) => setForm({ ...form, location: { ...form.location, en: e.target.value } })} />
              <input dir="rtl" className={inp} placeholder="مکان (فارسی)" value={form.location.fa} onChange={(e) => setForm({ ...form, location: { ...form.location, fa: e.target.value } })} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">سال</label>
              <input className={inp} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2024" />
            </div>
            <div>
              <label className="block text-sm mb-2">ظرفیت (MW)</label>
              <input className={inp} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} placeholder="50" />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">نوع پروژه</label>
            <select className={inp} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="">انتخاب کنید</option>
              <option value="Solar Farm">Solar Farm (نیروگاه)</option>
              <option value="Rooftop">Rooftop (پشت‌بامی)</option>
              <option value="Hybrid">Hybrid (هیبریدی)</option>
              <option value="EPC">EPC Project</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">وضعیت</label>
            <select className={inp} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="completed">تکمیل شده</option>
              <option value="in-progress">در حال اجرا</option>
              <option value="planned">برنامه‌ریزی شده</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">توضیحات</label>
            <FieldRenderer field={{ key: "description", label: "توضیحات", type: "richtext", i18n: true }} value={form.description} onChange={(v: any) => setForm({ ...form, description: v })} />
          </div>

          <div>
            <label className="block text-sm mb-2">گالری تصاویر</label>
            <FieldRenderer field={{ key: "images", label: "تصاویر", type: "gallery" }} value={form.images} onChange={(v: any) => setForm({ ...form, images: v })} />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-5 h-5" />
            <label>پروژه ویژه</label>
          </div>

          <button type="submit" className="w-full py-3 bg-[#f4a261] text-black font-bold rounded">ذخیره پروژه</button>
        </form>
        <button onClick={() => router.push("/manage/projects")} className="mt-6 text-gray-400 hover:text-white">← بازگشت</button>
      </div>
    </div>
  );
}
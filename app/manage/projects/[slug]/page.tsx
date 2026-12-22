"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FieldRenderer } from "@/components/admin/Fields";

export default function EditProject() {
  const { slug } = useParams();
  const router = useRouter();
  const [form, setForm] = useState<any>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/projects/" + slug).then((r) => r.json()).then((j) => {
      if (j.project) setForm(j.project);
    });
  }, [slug]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/projects/" + slug, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const j = await res.json();
    setMsg(j.success ? "✅ Saved!" : "❌ " + j.error);
    setTimeout(() => setMsg(""), 2000);
  };

  if (!form) return <div className="min-h-screen bg-[#0a1628] text-white p-8">Loading...</div>;

  const inp = "w-full px-3 py-2 bg-[#1a2a44] rounded border border-gray-600 text-white";

  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">ویرایش پروژه: {form.name?.fa || form.slug}</h1>
        {msg && <div className="mb-4 p-3 bg-[#1a2a44] rounded">{msg}</div>}
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">نام پروژه</label>
            <div className="space-y-2">
              <input dir="ltr" className={inp} value={form.name?.en || ""} onChange={(e) => setForm({ ...form, name: { ...form.name, en: e.target.value } })} />
              <input dir="rtl" className={inp} value={form.name?.fa || ""} onChange={(e) => setForm({ ...form, name: { ...form.name, fa: e.target.value } })} />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">مکان</label>
            <div className="space-y-2">
              <input dir="ltr" className={inp} value={form.location?.en || ""} onChange={(e) => setForm({ ...form, location: { ...form.location, en: e.target.value } })} />
              <input dir="rtl" className={inp} value={form.location?.fa || ""} onChange={(e) => setForm({ ...form, location: { ...form.location, fa: e.target.value } })} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">سال</label>
              <input className={inp} value={form.year || ""} onChange={(e) => setForm({ ...form, year: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-2">ظرفیت (MW)</label>
              <input className={inp} value={form.capacity || ""} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">نوع پروژه</label>
            <select className={inp} value={form.type || ""} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="">انتخاب کنید</option>
              <option value="Solar Farm">Solar Farm</option>
              <option value="Rooftop">Rooftop</option>
              <option value="Hybrid">Hybrid</option>
              <option value="EPC">EPC Project</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">وضعیت</label>
            <select className={inp} value={form.status || "completed"} onChange={(e) => setForm({ ...form, status: e.target.value })}>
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
            <input type="checkbox" checked={form.featured || false} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-5 h-5" />
            <label>پروژه ویژه</label>
          </div>

          <button type="submit" className="w-full py-3 bg-[#f4a261] text-black font-bold rounded">ذخیره تغییرات</button>
        </form>
        <button onClick={() => router.push("/manage/projects")} className="mt-6 text-gray-400 hover:text-white">← بازگشت</button>
      </div>
    </div>
  );
}
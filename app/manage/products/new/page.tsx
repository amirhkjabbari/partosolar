"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FieldRenderer } from "@/components/admin/Fields";

export default function NewProduct() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: { en: "", fa: "" },
    slug: "",
    description: { en: "", fa: "" },
    category: "",
    images: [],
    specs: [],
    featured: false,
  });
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const j = await res.json();
    if (j.success) {
      setMsg("✅ Product created!");
      setTimeout(() => router.push("/manage/products"), 1500);
    } else {
      setMsg("❌ " + j.error);
    }
  };

  const inp = "w-full px-3 py-2 bg-[#1a2a44] rounded border border-gray-600 text-white";

  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">افزودن محصول جدید</h1>
        {msg && <div className="mb-4 p-3 bg-[#1a2a44] rounded">{msg}</div>}
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">نام محصول (فارسی / English)</label>
            <div className="space-y-2">
              <input dir="ltr" className={inp} placeholder="English name" value={form.name.en} onChange={(e) => setForm({ ...form, name: { ...form.name, en: e.target.value } })} />
              <input dir="rtl" className={inp} placeholder="نام فارسی" value={form.name.fa} onChange={(e) => setForm({ ...form, name: { ...form.name, fa: e.target.value } })} />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Slug (URL)</label>
            <input className={inp} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="solar-panel-720w" required />
          </div>

          <div>
            <label className="block text-sm mb-2">دسته‌بندی</label>
            <input className={inp} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Solar Panels" />
          </div>

          <div>
            <label className="block text-sm mb-2">توضیحات</label>
            <FieldRenderer field={{ key: "description", label: "توضیحات", type: "richtext", i18n: true }} value={form.description} onChange={(v: any) => setForm({ ...form, description: v })} />
          </div>

          <div>
            <label className="block text-sm mb-2">گالری تصاویر</label>
            <FieldRenderer field={{ key: "images", label: "تصاویر", type: "gallery" }} value={form.images} onChange={(v: any) => setForm({ ...form, images: v })} />
          </div>

          <div>
            <label className="block text-sm mb-2">مشخصات فنی</label>
            <FieldRenderer field={{ key: "specs", label: "مشخصات", type: "repeater", itemFields: [
              { key: "label", label: "برچسب", type: "text", i18n: true },
              { key: "value", label: "مقدار", type: "text" },
            ]}} value={form.specs} onChange={(v: any) => setForm({ ...form, specs: v })} />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-5 h-5" />
            <label>محصول ویژه</label>
          </div>

          <button type="submit" className="w-full py-3 bg-[#f4a261] text-black font-bold rounded">ذخیره محصول</button>
        </form>
        <button onClick={() => router.push("/manage/products")} className="mt-6 text-gray-400 hover:text-white">← بازگشت</button>
      </div>
    </div>
  );
}
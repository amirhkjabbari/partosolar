"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FieldRenderer } from "@/components/admin/Fields";

export default function EditProduct() {
  const { slug } = useParams();
  const router = useRouter();
  const [form, setForm] = useState<any>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/products/" + slug).then((r) => r.json()).then((j) => {
      if (j.product) setForm(j.product);
    });
  }, [slug]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/products/" + slug, {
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
        <h1 className="text-3xl font-bold mb-8">ویرایش محصول: {form.name?.fa || form.slug}</h1>
        {msg && <div className="mb-4 p-3 bg-[#1a2a44] rounded">{msg}</div>}
        <form onSubmit={submit} className="space-y-6">
          <div>
            <label className="block text-sm mb-2">نام محصول</label>
            <div className="space-y-2">
              <input dir="ltr" className={inp} value={form.name?.en || ""} onChange={(e) => setForm({ ...form, name: { ...form.name, en: e.target.value } })} />
              <input dir="rtl" className={inp} value={form.name?.fa || ""} onChange={(e) => setForm({ ...form, name: { ...form.name, fa: e.target.value } })} />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">دسته‌بندی</label>
            <input className={inp} value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} />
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
            <input type="checkbox" checked={form.featured || false} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-5 h-5" />
            <label>محصول ویژه</label>
          </div>

          <button type="submit" className="w-full py-3 bg-[#f4a261] text-black font-bold rounded">ذخیره تغییرات</button>
        </form>
        <button onClick={() => router.push("/manage/products")} className="mt-6 text-gray-400 hover:text-white">← بازگشت</button>
      </div>
    </div>
  );
}
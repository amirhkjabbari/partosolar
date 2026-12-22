"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageName: name }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("✅ صفحه ساخته شد!");
        setTimeout(() => router.push("/manage"), 1500);
      } else {
        setMessage("❌ خطا: " + data.error);
      }
    } catch (e: any) {
      setMessage("❌ خطا: " + e.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1628] text-white p-8" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">ساخت صفحه جدید</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2">نام صفحه (انگلیسی):</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-[#1a2a44] rounded border border-gray-600"
              placeholder="مثلاً: Services"
              required
            />
          </div>
          <button type="submit" className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded font-semibold">
            ساخت صفحه
          </button>
        </form>
        {message && <div className="mt-6 p-4 bg-[#1a2a44] rounded">{message}</div>}
        <button onClick={() => router.push("/manage")} className="mt-6 text-gray-400 hover:text-white">
          ← بازگشت به داشبورد
        </button>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    // اینجا می‌توانید بعداً API اضافه کنید
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inp = "w-full px-4 py-3 bg-[#1a2a44] rounded border border-gray-600 text-white focus:border-[#f4a261] outline-none";

  return (
    <section className="bg-[#1a2a44] rounded-2xl p-8 max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-center">ارسال پیام</h3>
      {sent && <div className="mb-4 p-3 bg-green-700 rounded text-center">پیام ارسال شد!</div>}
      <form onSubmit={submit} className="space-y-4">
        <input className={inp} placeholder="نام شما" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input type="email" className={inp} placeholder="ایمیل" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <textarea rows={5} className={inp} placeholder="پیام شما" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
        <button type="submit" className="w-full py-3 bg-[#f4a261] text-black font-bold rounded hover:bg-[#e09150]">ارسال پیام</button>
      </form>
    </section>
  );
}
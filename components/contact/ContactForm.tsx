"use client";
import { useState } from "react";
import { Send, User, Mail, Building, Phone, MessageSquare, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", company: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  const inp = "w-full px-4 py-3 bg-[#0a1628] rounded-[10px] border border-white/10 text-white placeholder-gray-500 focus:border-[#F4a261]/50 focus:ring-2 focus:ring-[#F4a261]/20 outline-none transition-all duration-150";

  return (
    <section className="bg-[#0a1628] rounded-[16px] p-8 border border-white/5">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-[10px] bg-[#F4a261]/10 flex items-center justify-center">
          <Send className="w-5 h-5 text-[#F4a261]" strokeWidth={1.5} />
        </div>
        <h3 className="text-[20px] leading-[28px] font-bold">ارسال پیام</h3>
      </div>

      {sent && (
        <div className="mb-6 p-4 bg-green-900/30 border border-green-500/30 rounded-[10px] flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-green-300">پیام شما با موفقیت ارسال شد!</span>
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[14px] text-[#64748b] mb-2">نام و نام خانوادگی *</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input className={`${inp} pl-10`} placeholder="نام شما" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
          </div>

          <div>
            <label className="block text-[14px] text-[#64748b] mb-2">ایمیل *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input type="email" className={`${inp} pl-10`} placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required dir="ltr" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[14px] text-[#64748b] mb-2">شرکت / سازمان</label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input className={`${inp} pl-10`} placeholder="نام شرکت" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="block text-[14px] text-[#64748b] mb-2">شماره تماس</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input className={`${inp} pl-10`} placeholder="+98 912 123 4567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} dir="ltr" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[14px] text-[#64748b] mb-2">موضوع *</label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select className={`${inp} pl-10 appearance-none cursor-pointer`} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required>
              <option value="">انتخاب کنید...</option>
              <option value="solar">پنل خورشیدی</option>
              <option value="wind">توربین بادی</option>
              <option value="storage">سیستم ذخیره‌سازی</option>
              <option value="hybrid">راهکار هیبرید</option>
              <option value="epc">پروژه EPC</option>
              <option value="other">سایر</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[14px] text-[#64748b] mb-2">پیام *</label>
          <textarea rows={5} className={`${inp} resize-none`} placeholder="توضیحات پروژه یا درخواست شما..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
        </div>

        <button type="submit" disabled={loading} className="w-full py-4 bg-[#F4a261] text-[#0a1628] font-bold rounded-[10px] hover:bg-[#e09150] hover:shadow-[0_12px_32px_-8px_rgba(244,162,97,0.4)] hover:-translate-y-0.5 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          {loading ? <span>در حال ارسال...</span> : (<><Send className="w-5 h-5" /><span>ارسال پیام</span></>)}
        </button>
      </form>
    </section>
  );
}

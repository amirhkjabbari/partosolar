"use client";
import { useEffect, useState } from "react";

const inp: React.CSSProperties = { width: "100%", padding: "10px", marginBottom: "10px", background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: "8px", color: "#fff" };
const card: React.CSSProperties = { background: "#0d1f38", border: "1px solid #1e3a5f", borderRadius: "12px", padding: "16px", marginBottom: "16px" };
const btn: React.CSSProperties = { padding: "10px 18px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: 700 };
const lbl: React.CSSProperties = { fontSize: "12px", color: "#8aa0b8", marginBottom: "4px", display: "block" };

export default function ContactAdmin() {
  const [data, setData] = useState<any>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/contact").then(r => r.json()).then(j => setData(j.data || {}));
  }, []);

  if (!data) return <div style={{ padding: 40, color: "#fff" }}>Loading...</div>;

  const set = (k: string, v: any) => setData((d: any) => ({ ...d, [k]: v }));
  const updOffice = (i: number, k: string, v: string) => setData((d: any) => { const o = [...(d.offices || [])]; o[i] = { ...o[i], [k]: v }; return { ...d, offices: o }; });
  const addOffice = () => setData((d: any) => ({ ...d, offices: [...(d.offices || []), { flag: "", city_en: "", city_fa: "", role_en: "", role_fa: "", address_en: "", address_fa: "", phone: "", whatsapp: "", email: "", working_hours: "" }] }));
  const delOffice = (i: number) => setData((d: any) => ({ ...d, offices: (d.offices || []).filter((_: any, j: number) => j !== i) }));
  const updInfo = (i: number, k: string, v: string) => setData((d: any) => { const c = [...(d.contact_info || [])]; c[i] = { ...c[i], [k]: v }; return { ...d, contact_info: c }; });
  const addInfo = () => setData((d: any) => ({ ...d, contact_info: [...(d.contact_info || []), { icon: "MessageCircle", label_en: "", label_fa: "", value_en: "", value_fa: "", href: "" }] }));
  const delInfo = (i: number) => setData((d: any) => ({ ...d, contact_info: (d.contact_info || []).filter((_: any, j: number) => j !== i) }));

  const save = async () => {
    setMsg("Saving...");
    const r = await fetch("/api/admin/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data }) });
    const j = await r.json();
    setMsg(j.success ? "Saved!" : "Error: " + j.error);
  };

  const F = (label: string, val: string, on: (v: string) => void, area = false, ltr = false) => (
    <div><span style={lbl}>{label}</span>{area
      ? <textarea style={{ ...inp, minHeight: 60 }} value={val || ""} onChange={e => on(e.target.value)} />
      : <input style={inp} dir={ltr ? "ltr" : "rtl"} value={val || ""} onChange={e => on(e.target.value)} />}</div>
  );

  return (
    <div dir="rtl" style={{ fontFamily: "sans-serif", background: "#061224", minHeight: "100vh", color: "#fff", padding: "24px" }}>
      <h1 style={{ color: "#f4a261" }}>مدیریت اطلاعات تماس و دفاتر</h1>
      <button style={{ ...btn, background: "#f4a261", color: "#000", position: "sticky", top: 10, zIndex: 9 }} onClick={save}>💾 ذخیره تغییرات</button>
      {msg && <div style={{ margin: "10px 0", color: msg.startsWith("Saved") ? "#4ade80" : "#f87171" }}>{msg}</div>}

      <div style={card}>
        <h3>عنوان صفحه (Hero)</h3>
        {F("Hero Title (EN)", data.hero_title_en, v => set("hero_title_en", v))}
        {F("Hero Title (FA)", data.hero_title_fa, v => set("hero_title_fa", v))}
        {F("Hero Subtitle (EN)", data.hero_subtitle_en, v => set("hero_subtitle_en", v), true)}
        {F("Hero Subtitle (FA)", data.hero_subtitle_fa, v => set("hero_subtitle_fa", v), true)}
      </div>

      <div style={card}>
        <h3>اطلاعات تماس اصلی (سمت راست صفحه)</h3>
        {(data.contact_info || []).map((c: any, i: number) => (
          <div key={i} style={{ border: "1px dashed #1e3a5f", borderRadius: 8, padding: 12, marginBottom: 10 }}>
            <button style={{ ...btn, background: "#7f1d1d", color: "#fff", float: "left" }} onClick={() => delInfo(i)}>حذف</button>
            {F("آیکون", c.icon, v => updInfo(i, "icon", v))}
            {F("برچسب EN", c.label_en, v => updInfo(i, "label_en", v))}
            {F("برچسب FA", c.label_fa, v => updInfo(i, "label_fa", v))}
            {F("مقدار EN", c.value_en, v => updInfo(i, "value_en", v), false, true)}
            {F("مقدار FA", c.value_fa, v => updInfo(i, "value_fa", v), false, true)}
            {F("لینک", c.href, v => updInfo(i, "href", v), false, true)}
          </div>
        ))}
        <button style={{ ...btn, background: "#16a34a", color: "#fff" }} onClick={addInfo}>+ افزودن آیتم</button>
      </div>

      <div style={card}>
        <h3>دفاتر</h3>
        {(data.offices || []).map((o: any, i: number) => (
          <div key={i} style={{ border: "1px dashed #1e3a5f", borderRadius: 8, padding: 12, marginBottom: 10 }}>
            <button style={{ ...btn, background: "#7f1d1d", color: "#fff", float: "left" }} onClick={() => delOffice(i)}>حذف دفتر</button>
            {F("کد کشور (IR/AE/CN)", o.flag, v => updOffice(i, "flag", v))}
            {F("شهر EN", o.city_en, v => updOffice(i, "city_en", v))}
            {F("شهر FA", o.city_fa, v => updOffice(i, "city_fa", v))}
            {F("نقش EN", o.role_en, v => updOffice(i, "role_en", v))}
            {F("نقش FA", o.role_fa, v => updOffice(i, "role_fa", v))}
            {F("آدرس EN", o.address_en, v => updOffice(i, "address_en", v), true)}
            {F("آدرس FA", o.address_fa, v => updOffice(i, "address_fa", v), true)}
            {F("تلفن", o.phone, v => updOffice(i, "phone", v), false, true)}
            {F("واتساپ", o.whatsapp, v => updOffice(i, "whatsapp", v), false, true)}
            {F("ایمیل", o.email, v => updOffice(i, "email", v), false, true)}
            {F("ساعات کاری", o.working_hours, v => updOffice(i, "working_hours", v), false, true)}
          </div>
        ))}
        <button style={{ ...btn, background: "#16a34a", color: "#fff" }} onClick={addOffice}>+ افزودن دفتر جدید</button>
      </div>

      <button style={{ ...btn, background: "#f4a261", color: "#000" }} onClick={save}>💾 ذخیره تغییرات</button>
    </div>
  );
}

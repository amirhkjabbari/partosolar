"use client";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { FieldDef } from "@/lib/blocks/types";

const inp = "w-full px-3 py-2 bg-[#1a2a44] rounded border border-gray-600 text-white";

function I18n({ value, onChange, type }: any) {
  const v = value || { en: "", fa: "" };
  return (
    <div className="space-y-2">
      <input dir="ltr" className={inp} placeholder="English" value={v.en} onChange={(e) => onChange({ ...v, en: e.target.value })} />
      <textarea dir="rtl" rows={type === "textarea" ? 3 : 1} className={inp} placeholder="فارسی" value={v.fa} onChange={(e) => onChange({ ...v, fa: e.target.value })} />
    </div>
  );
}

function Rich({ value, onChange }: any) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [tab, setTab] = useState<"en" | "fa">("fa");
  const v = value || { en: "", fa: "" };
  const wrap = (a: string, b: string) => {
    const el = ref.current;
    if (!el) return;
    const s = el.selectionStart, e = el.selectionEnd, t = el.value;
    el.value = t.slice(0, s) + a + t.slice(s, e) + b + t.slice(e);
    onChange({ ...v, [tab]: el.value });
    el.focus();
  };
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <button type="button" onClick={() => setTab("fa")} className={"px-3 py-1 rounded " + (tab === "fa" ? "bg-[#f4a261] text-black" : "bg-[#1a2a44]")}>FA</button>
        <button type="button" onClick={() => setTab("en")} className={"px-3 py-1 rounded " + (tab === "en" ? "bg-[#f4a261] text-black" : "bg-[#1a2a44]")}>EN</button>
      </div>
      <div className="flex gap-1 flex-wrap">
        <button type="button" onClick={() => wrap("**", "**")} className="px-2 py-1 bg-[#1a2a44] rounded font-bold">B</button>
        <button type="button" onClick={() => wrap("*", "*")} className="px-2 py-1 bg-[#1a2a44] rounded italic">I</button>
        <button type="button" onClick={() => wrap("[", "](https://)")} className="px-2 py-1 bg-[#1a2a44] rounded">Link</button>
        <button type="button" onClick={() => wrap("## ", "")} className="px-2 py-1 bg-[#1a2a44] rounded">H2</button>
        <button type="button" onClick={() => wrap("- ", "")} className="px-2 py-1 bg-[#1a2a44] rounded">List</button>
      </div>
      <textarea ref={ref} dir={tab === "fa" ? "rtl" : "ltr"} rows={6} className={inp} value={v[tab]} onChange={(e) => onChange({ ...v, [tab]: e.target.value })} />
      <div className="text-xs text-gray-400 mt-1">Preview:</div>
      <div className="p-3 bg-[#0a1628] rounded border border-gray-700 leading-7">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{v[tab]}</ReactMarkdown>
      </div>
    </div>
  );
}

function ImageF({ value, onChange }: any) {
  const [up, setUp] = useState(false);
  const upload = async (e: any) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setUp(true);
    const fd = new FormData();
    fd.append("file", f as Blob);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const j = await r.json();
    setUp(false);
    if (j.url) onChange(j.url);
  };
  return (
    <div className="space-y-2">
      {value && <img src={value} alt="" className="h-24 rounded object-cover" />}
      <input type="text" className={inp} placeholder="/uploads/..." value={value || ""} onChange={(e) => onChange(e.target.value)} />
      <label className="inline-block px-3 py-1 bg-[#1a2a44] rounded cursor-pointer text-sm">
        {up ? "..." : "Upload"}
        <input type="file" accept="image/*" className="hidden" onChange={upload} />
      </label>
    </div>
  );
}

function GalleryF({ value, onChange }: any) {
  const arr = value || [];
  const [up, setUp] = useState(false);
  const upload = async (e: any) => {
    const files = e.target.files;
    if (!files) return;
    setUp(true);
    let next = [...arr];
    for (const f of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", f as Blob);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (j.url) next = [...next, { src: j.url, alt: "", caption: "" }];
    }
    onChange(next);
    setUp(false);
  };
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {arr.map((im: any, i: number) => (
          <div key={i} className="relative">
            <img src={im.src} className="h-20 w-full object-cover rounded" />
            <button type="button" onClick={() => onChange(arr.filter((_: any, j: number) => j !== i))} className="absolute top-0 right-0 bg-red-600 text-xs px-1 rounded">X</button>
            <input dir="rtl" className={inp + " mt-1 text-xs"} placeholder="caption" value={im.caption || ""} onChange={(e) => onChange(arr.map((x: any, j: number) => j === i ? { ...x, caption: e.target.value } : x))} />
          </div>
        ))}
      </div>
      <label className="inline-block px-3 py-1 bg-[#1a2a44] rounded cursor-pointer text-sm">
        {up ? "..." : "Add Images"}
        <input type="file" accept="image/*" multiple className="hidden" onChange={upload} />
      </label>
    </div>
  );
}

function Rep({ value, onChange, itemFields }: any) {
  const arr = value || [];
  return (
    <div className="space-y-2">
      {arr.map((it: any, i: number) => (
        <div key={i} className="border border-gray-700 rounded p-3 relative">
          <button type="button" onClick={() => onChange(arr.filter((_: any, j: number) => j !== i))} className="absolute top-2 left-2 text-red-400 text-xs">Remove</button>
          {itemFields.map((f: FieldDef) => (
            <div key={f.key} className="mb-2">
              <label className="block text-xs text-gray-400 mb-1">{f.label}</label>
              <FieldRenderer field={f} value={it[f.key]} onChange={(nv: any) => onChange(arr.map((x: any, j: number) => j === i ? { ...x, [f.key]: nv } : x))} />
            </div>
          ))}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...arr, {}])} className="px-3 py-1 bg-green-700 rounded text-sm">+ Add</button>
    </div>
  );
}

export function FieldRenderer({ field, value, onChange }: { field: FieldDef; value: any; onChange: (v: any) => void }) {
  if (field.type === "richtext") return <Rich value={value} onChange={onChange} />;
  if (field.type === "image") return <ImageF value={value} onChange={onChange} />;
  if (field.type === "gallery") return <GalleryF value={value} onChange={onChange} />;
  if (field.type === "repeater") return <Rep value={value} onChange={onChange} itemFields={field.itemFields} />;
  if (field.type === "select") return (
    <select className={inp} value={value || ""} onChange={(e) => onChange(e.target.value)}>
      {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
  if (field.i18n) return <I18n value={value} onChange={onChange} type={field.type} />;
  if (field.type === "textarea") return <textarea rows={3} className={inp} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
  return <input className={inp} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
}
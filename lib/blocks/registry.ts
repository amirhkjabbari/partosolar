import type { BlockDef } from "./types";

export const BLOCKS: BlockDef[] = [
  { type: "hero", name: "Hero", icon: "🎯", fields: [
    { key: "bgImages", label: "تصاویر پس‌زمینه", type: "gallery" },
    { key: "title", label: "عنوان", type: "text", i18n: true },
    { key: "title2", label: "عنوان ۲ (تأکید)", type: "text", i18n: true },
    { key: "subtitle", label: "زیرعنوان", type: "textarea", i18n: true },
  ]},
  { type: "heading", name: "تیتر", icon: "H", fields: [
    { key: "level", label: "سطح", type: "select", options: ["h1","h2","h3","h4"] },
    { key: "text", label: "متن", type: "text", i18n: true },
  ]},
  { type: "paragraph", name: "متن غنی", icon: "¶", fields: [
    { key: "content", label: "محتوا", type: "richtext", i18n: true },
  ]},
  { type: "image", name: "تصویر", icon: "🖼️", fields: [
    { key: "src", label: "تصویر", type: "image" },
    { key: "alt", label: "متن جایگزین", type: "text", i18n: true },
    { key: "caption", label: "زیرنویس", type: "text", i18n: true },
  ]},
  { type: "gallery", name: "گالری", icon: "🎞️", fields: [
    { key: "title", label: "عنوان گالری", type: "text", i18n: true },
    { key: "images", label: "تصاویر", type: "gallery" },
  ]},
  { type: "list", name: "لیست", icon: "•", fields: [
    { key: "ordered", label: "شماره‌دار؟", type: "select", options: ["no","yes"] },
    { key: "items", label: "آیتم‌ها", type: "repeater", itemFields: [
      { key: "text", label: "متن", type: "text", i18n: true },
    ]},
  ]},
  { type: "quote", name: "نقل‌قول", icon: "❝", fields: [
    { key: "text", label: "متن", type: "textarea", i18n: true },
    { key: "author", label: "نویسنده", type: "text", i18n: true },
  ]},
  { type: "stats", name: "آمار", icon: "📊", fields: [
    { key: "title", label: "عنوان", type: "text", i18n: true },
    { key: "items", label: "آیتم‌ها", type: "repeater", itemFields: [
      { key: "value", label: "مقدار", type: "text" },
      { key: "label", label: "برچسب", type: "text", i18n: true },
    ]},
  ]},
  { type: "cards", name: "کارت‌ها", icon: "🃏", fields: [
    { key: "title", label: "عنوان", type: "text", i18n: true },
    { key: "items", label: "کارت‌ها", type: "repeater", itemFields: [
      { key: "icon", label: "آیکون", type: "text" },
      { key: "title", label: "عنوان", type: "text", i18n: true },
      { key: "desc", label: "توضیح", type: "textarea", i18n: true },
    ]},
  ]},
  { type: "cta", name: "دعوت به اقدام", icon: "📣", fields: [
    { key: "title", label: "عنوان", type: "text", i18n: true },
    { key: "subtitle", label: "زیرعنوان", type: "textarea", i18n: true },
    { key: "btn", label: "متن دکمه", type: "text", i18n: true },
    { key: "href", label: "لینک دکمه", type: "text" },
  ]},
  { type: "separator", name: "جداکننده", icon: "—", fields: [] },
  { type: "contact_info", name: "اطلاعات تماس", icon: "📞", fields: [
    { key: "title", label: "عنوان", type: "text", i18n: true },
    { key: "items", label: "آیتم‌ها", type: "repeater", itemFields: [
      { key: "icon", label: "آیکون", type: "text" },
      { key: "label", label: "برچسب", type: "text", i18n: true },
      { key: "value", label: "مقدار", type: "text", i18n: true },
      { key: "href", label: "لینک", type: "text" },
    ]},
  ]},
  { type: "offices", name: "دفاتر", icon: "🏢", fields: [
    { key: "title", label: "عنوان", type: "text", i18n: true },
    { key: "items", label: "دفاتر", type: "repeater", itemFields: [
      { key: "city", label: "شهر", type: "text", i18n: true },
      { key: "address", label: "آدرس", type: "textarea", i18n: true },
      { key: "phone", label: "تلفن", type: "text" },
      { key: "email", label: "ایمیل", type: "text" },
    ]},
  ]},
];

export const getBlockDef = (t: string) => BLOCKS.find((b) => b.type === t);
export const defaultAttrs = (t: string) => {
  const def = getBlockDef(t);
  const a: Record<string, any> = {};
  (def?.fields || []).forEach((f) => {
    if (f.type === "repeater") a[f.key] = [];
    else if (f.type === "gallery") a[f.key] = [];
    else if (('i18n' in f)) a[f.key] = { en: "", fa: "" };
    else if (f.type === "select") a[f.key] = f.options[0];
    else a[f.key] = "";
  });
  return a;
};
import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name_en" } }),
    defineField({ name: "name_en", title: "Name (English)", type: "string" }),
    defineField({ name: "name_fa", title: "Name (Farsi)", type: "string" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["panels", "inverters", "storage", "electrical", "systems"] },
    }),
    defineField({ name: "featured", title: "Featured", type: "boolean" }),
    defineField({ name: "image", title: "Main Image", type: "image" }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      of: [{ type: "image" }],
      options: { layout: "grid" },
    }),
    defineField({
      name: "description_en",
      title: "Description (English)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "description_fa",
      title: "Description (Farsi)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "specs",
      title: "Specifications",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label_en", title: "Label (English)", type: "string" }),
            defineField({ name: "label_fa", title: "Label (Farsi)", type: "string" }),
            defineField({ name: "value", title: "Value", type: "string" }),
          ],
        },
      ],
    }),
  ],
});

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name_en" } }),
    defineField({ name: "name_en", title: "Name (English)", type: "string" }),
    defineField({ name: "name_fa", title: "Name (Farsi)", type: "string" }),
    defineField({ name: "year", title: "Year", type: "number" }),
    defineField({ name: "capacity", title: "Capacity", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "type", title: "Type", type: "string" }),
    defineField({ name: "featured", title: "Featured", type: "boolean" }),
    defineField({ name: "image", title: "Image", type: "image" }),
  ],
});

export const contact = defineType({
  name: "contact",
  title: "Contact Page",
  type: "document",
  fields: [
    defineField({ name: "hero_title_en", title: "Hero Title (English)", type: "string" }),
    defineField({ name: "hero_title_fa", title: "Hero Title (Farsi)", type: "string" }),
    defineField({ name: "hero_title2_en", title: "Hero Line 2 (English)", type: "string" }),
    defineField({ name: "hero_title2_fa", title: "Hero Line 2 (Farsi)", type: "string" }),
    defineField({ name: "hero_subtitle_en", title: "Subtitle (English)", type: "string" }),
    defineField({ name: "hero_subtitle_fa", title: "Subtitle (Farsi)", type: "string" }),
    defineField({ name: "info_title_en", title: "Info Section Title (English)", type: "string" }),
    defineField({ name: "info_title_fa", title: "Info Section Title (Farsi)", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "string" }),
    defineField({ name: "offices_title_en", title: "Offices Title (English)", type: "string" }),
    defineField({ name: "offices_title_fa", title: "Offices Title (Farsi)", type: "string" }),
    defineField({ name: "office1_city_en", title: "Office 1 City (English)", type: "string" }),
    defineField({ name: "office1_city_fa", title: "Office 1 City (Farsi)", type: "string" }),
    defineField({ name: "office1_address_en", title: "Office 1 Address (English)", type: "string" }),
    defineField({ name: "office1_address_fa", title: "Office 1 Address (Farsi)", type: "string" }),
    defineField({ name: "office1_phone", title: "Office 1 Phone", type: "string" }),
    defineField({ name: "office1_email", title: "Office 1 Email", type: "string" }),
    defineField({ name: "office2_city_en", title: "Office 2 City (English)", type: "string" }),
    defineField({ name: "office2_city_fa", title: "Office 2 City (Farsi)", type: "string" }),
    defineField({ name: "office2_address_en", title: "Office 2 Address (English)", type: "string" }),
    defineField({ name: "office2_address_fa", title: "Office 2 Address (Farsi)", type: "string" }),
    defineField({ name: "office2_phone", title: "Office 2 Phone", type: "string" }),
    defineField({ name: "office2_email", title: "Office 2 Email", type: "string" }),
  ],
});

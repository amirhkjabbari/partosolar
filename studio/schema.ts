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
    defineField({ name: "image", title: "Image", type: "image" }),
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
  ],
});

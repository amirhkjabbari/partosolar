export type FieldDef =
  | { key: string; label: string; type: "text" | "textarea" | "richtext"; i18n?: boolean }
  | { key: string; label: string; type: "image" }
  | { key: string; label: string; type: "gallery" }
  | { key: string; label: string; type: "select"; options: string[] }
  | { key: string; label: string; type: "repeater"; itemFields: FieldDef[] };

export interface BlockDef {
  type: string;
  name: string;
  icon: string;
  fields: FieldDef[];
}

export interface Block {
  id: string;
  type: string;
  attrs: Record<string, any>;
}
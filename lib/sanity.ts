const PROJECT_ID = "kokl0hfk";
const DATASET = "production";
const API_VERSION = "2024-01-01";

export const client = {
  async fetch(query: string, params?: Record<string, any>) {
    const url = new URL(
      `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}`
    );
    url.searchParams.set("query", query);
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        url.searchParams.set("$" + k, typeof v === "object" ? JSON.stringify(v) : String(v));
      }
    }
    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) throw new Error("Sanity fetch failed: " + res.status);
    const json = await res.json();
    return json.result;
  },
};

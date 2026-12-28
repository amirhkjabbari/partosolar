import { client } from "@/lib/sanity";

async function getProducts() {
  return client.fetch(`*[_type == "product"]`);
}

export default async function SanityTestPage() {
  const products = await getProducts();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Sanity Test</h1>
      <p>تعداد محصولات: {products.length}</p>
      <ul>
        {products.map((p: any) => (
          <li key={p._id}>{p.name_en}</li>
        ))}
      </ul>
    </div>
  );
}
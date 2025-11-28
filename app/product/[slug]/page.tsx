"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ProductPage() {
  const params = useParams();
  const slug = params?.slug;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    async function loadProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${slug}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h2 style={{ background: "#ccc", height: 24, width: 200, marginBottom: 10 }}></h2>
        <p style={{ background: "#eee", height: 16, width: "100%", marginBottom: 6 }}></p>
        <p style={{ background: "#eee", height: 16, width: "80%", marginBottom: 6 }}></p>
        <p style={{ background: "#eee", height: 16, width: "90%", marginBottom: 6 }}></p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 20 }}>
        <h1>Product page crashed</h1>
        <p>{error}</p>
        <button onClick={() => { setLoading(true); setError(null); }}>Retry</button>
      </div>
    );
  }

  if (!product) {
    return <div style={{ padding: 20 }}><h2>Product not found</h2></div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Product Page</h1>
      <p><strong>Slug:</strong> {slug}</p>
      <p><strong>Title:</strong> {product.title}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>
    </div>
  );
}

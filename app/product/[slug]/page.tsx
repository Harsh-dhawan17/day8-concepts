type ProductPageProps = {
  params: { slug: string };
};

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div style={{ padding: 20 }}>
      <h1>Product Page</h1>
      <p><strong>Slug:</strong> {params.slug}</p>
    </div>
  );
}

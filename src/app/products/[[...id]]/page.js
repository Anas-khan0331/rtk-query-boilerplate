import ProductDetailView from "@/components/ProductDetailView";

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const productId = Array.isArray(resolvedParams?.id)
    ? resolvedParams.id[0]
    : resolvedParams?.id;

  return <ProductDetailView productId={productId} />;
}

// app/products/[slug]/page.js
import { notFound } from "next/navigation";
import ProductDetail from "../../../../components/ui/products/productDetails";

async function getProduct(slug) {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/product/show/${slug}`
    );

    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export default async function ProductPage({ params }) {
  const product = await getProduct(params.slug);
  if (!product) {
    notFound();
  }

  return <ProductDetail data={product} />;
}

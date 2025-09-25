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
    return null;
  }
}

export default async function ProductPage({ params }) {
  const { slug } = params; // Directly destructure from params
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail data={product} />;
}

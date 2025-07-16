import { useEffect, useState } from "react";
import Product from "./product";

async function getProducts(product_id) {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/similar/${product_id}?limit=6`
    );
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

const SimilarProducts = ({ product_id }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async (more = false) => {
    try {
      setLoading(true);
      const data = await getProducts(product_id);
      setProducts(data?.data?.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading && <div>Loading </div>}
      {error && <div>{error} </div>}
      {!loading && !error && (
        <div className="product-listing">
          {products.length > 0 ? (
            products.map((product) => (
              <Product key={product.id} product={product} />
            ))
          ) : (
            <div>No similar products</div>
          )}
        </div>
      )}
    </>
  );
};

export default SimilarProducts;

import { useEffect, useState } from "react";
import Product from "./product";
import { useAuth } from "@/hooks/useAuth";
import api from "@/api/api";
import Loader from "../loader";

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
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  const fetchWishlist = async () => {
    try {
      const response = await api.get(`/user/wishlist?limit=100`);
      const data = response?.data?.data || response?.data || response;
      const items = data?.wishlist || data?.items || [];
      setWishlist(items);
    } catch (error) {
      console.log("Failed to fetch wishlist:", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlist([]); // Clear wishlist when logged out
    }
  }, [isAuthenticated]);

  const handleWishlistChange = () => {
    if (isAuthenticated) {
      fetchWishlist();
    }
  };

  const fetchProducts = async () => {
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
  }, [product_id]);

  return (
    <>
      {loading && <Loader />}
      {error && <div>{error} </div>}
      {!loading && !error && (
        <div className="product-listing">
          {products.length > 0 ? (
            products.map((product) => {
              const onWishlist = wishlist.some(
                (item) => item.id === product.id
              );
              return (
                <Product
                  onWishlist={onWishlist}
                  key={product.id}
                  product={product}
                  onWishlistChange={handleWishlistChange}
                />
              );
            })
          ) : (
            <div>No similar products</div>
          )}
        </div>
      )}
    </>
  );
};

export default SimilarProducts;

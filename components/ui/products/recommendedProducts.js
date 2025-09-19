import { useEffect, useState } from "react";
import Product from "./product";
import { useAuth } from "@/hooks/useAuth";
import api from "@/api/api";
import Loader from "../loader";

async function getRecommendedProducts(product_id, categoryRef, userId = null) {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/recommendations/${product_id}?category_ref=${categoryRef}&limit=6${
          userId ? "&user_id=" + userId : ""
        }`
    );
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

const RecommendedProducts = ({ product_id, categoryRef }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated, user } = useAuth();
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

  const fetchRecommendedProducts = async () => {
    try {
      setLoading(true);
      const data = await getRecommendedProducts(
        product_id,
        categoryRef,
        isAuthenticated ? user.user_id : null
      );
      setProducts(data?.data?.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendedProducts();
  }, []);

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
                  key={product.product_id}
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

export default RecommendedProducts;

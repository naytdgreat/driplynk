import { useEffect, useState } from "react";
import Product from "./product";
import { useAuth } from "@/hooks/useAuth";
import api from "@/api/api";
import Loader from "../loader";
import ProductTwo from "./productTwo";
import { useTranslations } from "next-intl";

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
    throw error;
  }
}

const RecommendedProducts = ({ product_id, categoryRef }) => {
  const t = useTranslations("product");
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
      //Failed to fetch wishlist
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
            products.map((product, index) => {
              const onWishlist = wishlist.some(
                (item) => item.id === product.product_id
              );
              return (
                <ProductTwo
                  onWishlist={onWishlist}
                  key={index}
                  product={product}
                  onWishlistChange={handleWishlistChange}
                />
              );
            })
          ) : (
            <div>{t("noStylesReturned")}</div>
          )}
        </div>
      )}
    </>
  );
};

export default RecommendedProducts;

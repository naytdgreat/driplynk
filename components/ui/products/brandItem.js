import Link from "next/link";
import { TbShoppingBagHeart } from "react-icons/tb";
import { useState, useEffect } from "react";
import api from "@/api/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/toast";

const BrandItem = ({ brand, onFavoriteChange }) => {
  const { isAuthenticated, user } = useAuth();
  const { addToast } = useToast();
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check if brand is already in favorites
  useEffect(() => {
    checkIfFavorite();
  }, [brand]);

  const checkIfFavorite = async () => {
    if (!isAuthenticated) return;

    try {
      const response = await api.get(`/user/favorite-brands`);
      const favoriteBrands = response.data?.data?.brands || [];
      const isFav = favoriteBrands.some((favBrand) => favBrand.id === brand.id);
      console.log(isFav);
      setIsFavorite(isFav);
    } catch (error) {
      console.error("Error checking favorite status:", error);
    }
  };

  const handleAddFavorite = async () => {
    if (!isAuthenticated) {
      addToast("Please login to add favorites", { type: "error" });
      return;
    }

    try {
      setLoading(true);
      if (isFavorite) {
        // Remove from favorites
        await api.delete(`/user/favorite-brand/${brand.id}`, {
          user_id: user.user_id,
        });
        setIsFavorite(false);
        addToast("Brand removed from favorites", { type: "success" });
      } else {
        // Add to favorites
        await api.post("/user/favorite-brand", {
          retailer_id: brand.id,
          arrivals_alert: false,
          price_drops_alert: true,
          discount_alert: false,
        });
        setIsFavorite(true);
        addToast("Brand added to favorites", { type: "success" });
      }

      // Notify parent component of the change
      if (onFavoriteChange) {
        onFavoriteChange();
      }
    } catch (error) {
      console.error("Error updating favorite:", error);
      const errorMsg =
        error.response?.data?.message || "Failed to update favorites";
      addToast(errorMsg, { type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="brand-item">
      <div
        className="thumbnail"
        style={{
          backgroundImage: `url(${
            brand.avatar ? brand.avatar : "/images/illustrations/storefront.jpg"
          })`,
        }}
      >
        <span
          onClick={handleAddFavorite}
          className={isFavorite ? "favorite" : ""}
          style={{
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          <TbShoppingBagHeart />
        </span>
      </div>
      <Link href={`/brands/${brand.id}`}>
        {brand.name ? brand.name : `Seller ${brand.id}`}
      </Link>
    </div>
  );
};

export default BrandItem;

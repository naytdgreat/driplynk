"use client";
import { useEffect, useState } from "react";
import BrandItem from "../brandItem";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";
import Loader from "../../loader";

const FavBrands = () => {
  const [loading, setLoading] = useState(false);
  const [brands, setBrands] = useState([]);

  const fetchUserInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/user/favorite-brands");
      const retrievedInfo = response?.data?.data || [];
      setBrands(retrievedInfo.brands);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const deleteFavBrand = async (id) => {
    try {
      const response = await api.delete(`/user/favorite-brand/${id}`);
      if (response.data.statusCode === 200) {
        return true;
      }
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return false;
      //show login modal
    }
  };

  const { toasts, addToast, removeToast } = useToast();
  const handleRemoval = (id) => {
    const brand = brands.find((brand) => brand.id === id);

    if (deleteFavBrand(brand.id)) {
      setBrands(brands.filter((brand) => brand.id !== id));
      addToast(`${brand.name} Brand removed from favourites`, {
        type: "success",
        heading: "Brand Removed",
      });
    } else {
      addToast(`Unable to remove brand`, {
        type: "error",
      });
    }
  };
  return (
    <>
      <h4 className="tab-header">Favourite Brands</h4>
      <div className="fav-brands">
        {loading ? (
          <Loader />
        ) : brands.length > 0 ? (
          brands.map((brand) => (
            <BrandItem
              key={brand.id}
              brand={brand}
              onRemove={() => handleRemoval(brand.id)}
            />
          ))
        ) : (
          <p style={{ textAlign: "center" }}>No favourite brands added.</p>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default FavBrands;

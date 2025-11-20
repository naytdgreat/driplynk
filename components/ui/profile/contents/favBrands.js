"use client";
import { useEffect, useState } from "react";
import BrandItem from "../brandItem";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";
import Loader from "../../loader";
import { useTranslations } from "next-intl";

const FavBrands = () => {
  const t = useTranslations("favBrandsPage");
  const [loading, setLoading] = useState(false);
  const [brands, setBrands] = useState([]);

  const fetchUserInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/user/favorite-brands");
      const retrievedInfo = response?.data?.data || [];
      setBrands(retrievedInfo.brands);
    } catch (error) {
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
      return false;
      //show login modal
    }
  };

  const { toasts, addToast, removeToast } = useToast();
  const handleRemoval = (id) => {
    const brand = brands.find((brand) => brand.id === id);

    if (deleteFavBrand(brand.id)) {
      setBrands(brands.filter((brand) => brand.id !== id));
      addToast(`${brand.name} ${t("brandRemovedMessage")}`, {
        type: "success",
        heading: t("brandRemoved"),
      });
    } else {
      addToast(t("failedToRemoveBrand"), {
        type: "error",
      });
    }
  };
  return (
    <>
      <h4 className="tab-header">{t("favoriteBrands")}</h4>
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
          <p style={{ textAlign: "center" }}>{t("noFavoriteBrands")}</p>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default FavBrands;

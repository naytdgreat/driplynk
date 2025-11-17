"use client";
import "../../../src/styles/styles.css";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Sort from "../../../components/ui/products/sort";
import Input from "../../../components/ui/forms/input";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useEffect, useState } from "react";
import BrandSort from "../../../components/ui/products/brandSort.js";
import BrandItem from "../../../components/ui/products/brandItem";
import { useAuth } from "@/hooks/useAuth";
import Loader from "../../../components/ui/loader";
import { useTranslations } from "next-intl";

async function getBrands(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/brands${queryString ? `?${queryString}` : ""}`
    );

    return await response.json();
  } catch (error) {
    throw error;
  }
}

const Brands = () => {
  const t = useTranslations("brands");
  const [params, setParams] = useState({ page: 1, limit: 12 });
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  const { isAuthenticated } = useAuth();
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSort = (data) => {
    const sortedBrands = [...brands];

    if (data.sort === "name") {
      sortedBrands.sort((a, b) => {
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();

        if (data.order === "ASC") {
          return nameA.localeCompare(nameB);
        } else if (data.order === "DESC") {
          return nameB.localeCompare(nameA);
        }
        return 0;
      });
    }
    setBrands(sortedBrands);
  };

  const fetchBrands = async (more = false) => {
    try {
      setLoading(true);
      const data = await getBrands(params);
      const retrievedBrands = data?.data?.brands || [];

      if (more) {
        setBrands((prevBrands) => [...prevBrands, ...retrievedBrands]);
      } else {
        setBrands(retrievedBrands);
      }
      setPagination(data?.data?.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, [params, refreshTrigger]);

  const handleSearch = (data) => {
    setParams((prev) => ({
      ...prev,
      search: data.search,
    }));
  };

  const handleFavoriteChange = () => {
    // Trigger a refresh to update the favorite status of all brands
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div>
      <Navigation />
      <div className="shop-header">
        <h2>{t("brands")}</h2>
        <div>
          <div className="search">
            <form onSubmit={handleSubmit(handleSearch)}>
              <Input
                type="text"
                id="name"
                name="search"
                placeholder="search..."
                inputThumbnail="/images/icons/search.svg"
                hasShow={false}
                errors={errors.search}
                width="full"
                {...register("search", {})}
              />
            </form>
          </div>
          <BrandSort onSort={handleSort} />
        </div>
      </div>
      <div className="brands-main">
        {loading && <Loader />}
        {error && <div>{error} </div>}
        {!loading &&
          !error &&
          (brands.length > 0 ? (
            brands.map((brand) => (
              <BrandItem
                brand={brand}
                key={brand.id}
                onFavoriteChange={handleFavoriteChange}
              />
            ))
          ) : (
            <div>{t("noBrandsFound")}</div>
          ))}
      </div>
    </div>
  );
};

export default Brands;

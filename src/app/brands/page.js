"use client";
import "../../../src/styles/styles.css";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Sort from "../../../components/ui/products/sort";
import Input from "../../../components/ui/forms/input";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useEffect, useState } from "react";
import BrandSort from "../../../components/ui/products/brandSort.js";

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

    // if (!response.ok) {
    //   throw new Error("Failed to fetch products");
    // }
    return await response.json();
  } catch (error) {
    // console.error("Error fetching product:", error);
    throw error;
  }
}

const Brands = () => {
  const [params, setParams] = useState({ page: 1, limit: 6 });
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const handleSort = (data) => {
    // Make a copy of the original brands array to avoid mutating the original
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
        return 0; // default no sort if order is invalid
      });
    }
    setBrands(sortedBrands);
  };

  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState(null);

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
  }, [params]);

  const handleSearch = (data) => {
    console.log(data);
    setParams((prev) => ({
      ...prev,
      search: data.search,
    }));
    getBrands(data);
  };

  return (
    <div>
      <Navigation />
      <div className="shop-header">
        <h2>Brands</h2>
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
        {loading && <div>Loading </div>}
        {error && <div>{error} </div>}
        {!loading &&
          !error &&
          (brands.length > 0 ? (
            brands.map((brand) => (
              <div key={brand.id} className="brand-item">
                <div
                  className="thumbnail"
                  style={{
                    backgroundImage:
                      "url('/images/illustrations/puma-logo.png')",
                  }}
                >
                  <span>
                    <img src="/images/icons/shopping-bag-favorite.svg"></img>
                  </span>
                </div>
                <Link href={`/brands/${brand.id}`}>{brand.name}</Link>
              </div>
            ))
          ) : (
            <div>No brands found</div>
          ))}
      </div>
    </div>
  );
};

export default Brands;

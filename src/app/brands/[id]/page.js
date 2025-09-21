"use client";
import { useState, useRef, useEffect, use } from "react";
import Navigation from "../../../../components/ui/common/navigation/navigation";
import Filter from "../../../../components/ui/products/filter";
import Product from "../../../../components/ui/products/product";
import Sort from "../../../../components/ui/products/sort";
import "../../../../src/styles/styles.css";
import { useAuth } from "@/hooks/useAuth";
import api from "@/api/api";
import Link from "next/link";
import { BsFacebook, BsInstagram, BsTwitterX, BsYoutube } from "react-icons/bs";
import Loader from "../../../../components/ui/loader";
import { PiSealCheckFill } from "react-icons/pi";

function useScreenSize() {
  // Initialize state with undefined to handle SSR
  const [screenSize, setScreenSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    // Only run on client side
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setScreenSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      };

      // Set initial size
      handleResize();

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);
  return screenSize;
}

async function getProducts(brandId, params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/brand/${brandId}/${queryString ? `?${queryString}` : ""}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return await response.json();
  } catch (error) {
    // console.error("Error fetching product:", error);
    throw error;
  }
}

async function getFilteredProducts(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/filter${queryString ? `?${queryString}` : ""}`
    );

    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

async function getBrandDetails(brandId) {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/product/brand-details/${brandId}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch brand details");
    }
    return await response.json();
  } catch (error) {
    // console.error("Error fetching product:", error);
    throw error;
  }
}

export default function Brand({ gender, params }) {
  const { id } = use(params);
  const brandId = id;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState(false);
  const { width } = useScreenSize();
  const [four, setFour] = useState(false);
  const ref = useRef(null);
  const [pagination, setPagination] = useState();
  const [filterParams, setFilterParams] = useState({
    gender: gender,
    page: 1,
    limit: 6,
  });
  const [productParams, setProductParams] = useState({
    page: 1,
    per_page: 6,
    limit: 6,
    sort: "created_at",
    order: "DESC",
  });

  const { isAuthenticated, user } = useAuth();

  const [loadingInfo, setLoadingInfo] = useState(false);
  const [brandInfo, setBrandInfo] = useState({});
  const [socials, setSocials] = useState([]);

  const fetchBrandInfo = async (more = false) => {
    try {
      setLoadingInfo(true);
      const data = await getBrandDetails(brandId);
      const retrieved = data?.data || {};
      setBrandInfo(retrieved);
      const parsed = JSON.parse(retrieved.socials.trim());
      setSocials(parsed instanceof Array ? parsed : []); //if its an array return or return empty
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingInfo(false);
    }
  };

  useEffect(() => {
    fetchBrandInfo();
  }, []);

  const fetchProducts = async (more = false) => {
    try {
      setLoading(true);
      const data = await getProducts(brandId, productParams);
      const retrievedProducts = data?.data?.products || [];

      if (more) {
        setProducts((prevProducts) => [...prevProducts, ...retrievedProducts]);
      } else {
        setProducts(retrievedProducts);
      }
      setPagination(data?.data?.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [productParams]);

  const fetchFilteredProducts = async (more = false) => {
    try {
      setLoading(true);
      const data = await getFilteredProducts(filterParams);
      const retrievedProducts = data?.data?.products || [];

      if (more) {
        setProducts((prevProducts) => [...prevProducts, ...retrievedProducts]);
      } else {
        setProducts(retrievedProducts);
      }
      setPagination(data?.data?.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (gender !== "unisex") fetchFilteredProducts();
  }, [filterParams]);

  const toggleFilter = () => {
    setFilter((prev) => !prev);
    setFour((prev) => prev && width > 1300);
  };
  const handleSort = (data) => {
    setProductParams((prevParams) => ({
      ...prevParams,
      sort: data.sort,
      order: data.order,
    }));
  };

  const handleFilterSelection = (data) => {
    if (data.type === "category") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        category_id: data.category_id,
      }));
    }
    if (data.type === "price") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        min_price: data.min_price,
        max_price: data.max_price,
      }));
    }
    if (data.type === "gender") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        gender: data.gender,
      }));
    }
    if (data.type === "date_range") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        date_range: data.date_range,
      }));
    }
    if (data.type === "available") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        available: data.available,
      }));
    }
  };

  const handleFiltering = () => {
    fetchFilteredProducts();
  };

  const resetFilter = () => {
    setError(false);
    setProductParams({
      page: 1,
      per_page: 6,
      limit: 6,
      sort: "created_at",
      order: "DESC",
    });
  };

  const [filterActive, setFilterActive] = useState(false);

  const moreProducts = () => {
    if (filterActive) {
      if (pagination?.has_next) {
        setFilterParams((prevParams) => ({
          ...prevParams,
          page: prevParams.page + 1,
        }));
      }
      fetchFilteredProducts(true); //set more to true so that results is appended not set
    } else {
      if (pagination?.has_next) {
        setProductParams((prevParams) => ({
          ...prevParams,
          page: prevParams.page + 1,
        }));
      }
    }
  };
  const [wishlist, setWishlist] = useState([]);

  //start
  const fetchWishlist = async () => {
    try {
      const response = await api.get(`/user/wishlist?limit=100`);
      const data = response?.data?.data || response?.data || response;
      const items = data?.wishlist || data?.items || [];
      setWishlist(items);
    } catch (error) {
      console.log("Failed to fetch wishlist:", error);
    } finally {
      console.log("Done Loading wishlist");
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
  //end

  return (
    <div className="homepage">
      <Navigation />
      {loadingInfo ? (
        <Loader />
      ) : (
        <section className="brand">
          <div
            className="cover"
            style={{
              backgroundImage: `url(${
                brandInfo.cover_image
                  ? brandInfo.cover_image
                  : "/images/illustrations/signup-banner.png"
              })`,
            }}
          >
            {/* <span>
              <img src="/images/icons/heart-line.svg" />
            </span> */}
          </div>
          <div className="info">
            <img
              src={
                brandInfo.avatar
                  ? brandInfo.avatar
                  : "/images/illustrations/avatar.png"
              }
            />
            <div className="name">
              <h4>
                {brandInfo.name ? brandInfo.name : `Seller ${brandInfo.id}`}
              </h4>
              <PiSealCheckFill />
            </div>
            <div className="socials">
              {socials.length > 0 &&
                socials.map((media) => {
                  if (media.platform === "facebook")
                    return (
                      <Link key={media.platform} href={media.link}>
                        <BsFacebook />
                      </Link>
                    );
                  else if (media.platform === "instagram")
                    return (
                      <Link key={media.platform} href={media.link}>
                        <BsInstagram />
                      </Link>
                    );
                  else if (media.platform === "x")
                    return (
                      <Link key={media.platform} href={media.link}>
                        <BsTwitterX />
                      </Link>
                    );
                  else if (media.platform === "youtube")
                    return (
                      <Link key={media.platform} href={media.link}>
                        <BsYoutube />
                      </Link>
                    );
                })}
            </div>
          </div>
        </section>
      )}

      <div className="shop-header">
        {/* <h2>New Arrivals (1234)</h2> */}
        <div>
          <div className="toggle-filter">
            <span>Show filter</span>
            <img
              onClick={toggleFilter}
              src={
                filter
                  ? "/images/icons/toggle-on.png"
                  : "/images/icons/toggle-off.png"
              }
              alt={filter ? "Hide filters" : "Show filters"}
            />
          </div>
          <Sort onSort={handleSort} />
        </div>
      </div>
      <div className="main">
        <aside className={`${filter ? "" : "off"}`}>
          <div className="filtering">
            <Filter name="Category" onSelect={handleFilterSelection} />
            {gender === "unisex" && (
              <Filter name="Gender" onSelect={handleFilterSelection} />
            )}
            <Filter name="Price" onSelect={handleFilterSelection} />
            <Filter name="Date Range" onSelect={handleFilterSelection} />
            <Filter name="Availability" onSelect={handleFilterSelection} />
          </div>
          <div className="filter-submit">
            <button onClick={resetFilter}>Reset</button>
            <button onClick={handleFiltering}>Apply Filter</button>
          </div>
        </aside>
        <div className="content">
          {loading && <Loader />}
          {error && <div> No products </div>}
          {!loading && !error && (
            <div className={`product-list ${four ? "setfour" : ""}`}>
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
                      onWishlistChange={handleWishlistChange} // Add this prop
                    />
                  );
                })
              ) : (
                <div>No products to display</div>
              )}
            </div>
          )}

          {/* <div className="more">
            {pagination && pagination.has_next && (
              <button onClick={() => moreProducts()}>Load More Reviews</button>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}

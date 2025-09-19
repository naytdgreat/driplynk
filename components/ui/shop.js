"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "../../components/ui/common/navigation/navigation";
import Filter from "../../components/ui/products/filter";
import Product from "../../components/ui/products/product";
import Sort from "../../components/ui/products/sort";
import "../../src/styles/styles.css";
import "../../src/styles/admin.css";
import { useAuth } from "@/hooks/useAuth";
import api from "@/api/api";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  Navigation as SwiperNavigation,
  Pagination as SwiperPagination,
  Mousewheel,
  Keyboard,
  Autoplay,
} from "swiper/modules";
import {
  calculateDateProgress,
  cleanAndFormat,
  formatDate,
  trimString,
} from "@/common/commonFunctions";
import Progress from "./common/progress";
import BulletWithBg from "./common/bulletWithBg";
import Badge from "./common/badge";
import Link from "next/link";
import { CgClose } from "react-icons/cg";
import CampaignInfo from "../campaignInfo";
import Pagination from "../admin/pagination";
import Loader from "./loader";
//import Pagination from "../../../../components/admin/pagination";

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

async function getProducts(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product${queryString ? `?${queryString}` : ""}`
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

async function getCampaigns(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/campaign${queryString ? `?${queryString}` : ""}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch campaigns");
    }
    return await response.json();
  } catch (error) {
    // console.error("Error fetching product:", error);
    throw error;
  }
}

export default function Shop({ gender }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState(false);
  const { width } = useScreenSize();
  const [four, setFour] = useState(false);
  const ref = useRef(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    total: 0,
    hasNext: false,
  });
  const [filterParams, setFilterParams] = useState({
    gender: gender,
    page: 1,
    limit: 6,
  });
  const [params, setParams] = useState({
    page: 1,
    per_page: 6,
    limit: 6,
    sort: "created_at",
    order: "DESC",
  });

  const { isAuthenticated, user } = useAuth();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts(params);
      const retrievedProducts = data?.data?.products || [];
      const paginationDataRetrieved = data?.data?.pagination || null;
      setProducts(retrievedProducts);
      const paginationData = {
        currentPage: paginationDataRetrieved.current_page,
        total: paginationDataRetrieved.total,
        hasNext: paginationDataRetrieved.has_next,
        hasPrev: paginationDataRetrieved.has_prev,
        perPage: paginationDataRetrieved.per_page,
        offset: paginationDataRetrieved.offset,
        lastPage: paginationDataRetrieved.last_page,
        totalPages: paginationDataRetrieved.total_pages,
      };
      setPagination(paginationData);
      console.log(data);
    } catch (err) {
      setError(err.message);
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (gender === "unisex") fetchProducts();
  }, [params]);

  const fetchFilteredProducts = async () => {
    try {
      setLoading(true);
      const data = await getFilteredProducts(filterParams);
      const retrievedProducts = data?.data?.products || [];
      const paginationDataRetrieved = data?.data?.pagination || null;
      setProducts(retrievedProducts);
      if (paginationDataRetrieved) {
        const paginationData = {
          currentPage: paginationDataRetrieved.current_page,
          total: paginationDataRetrieved.total,
          hasNext: paginationDataRetrieved.has_next,
          hasPrev: paginationDataRetrieved.has_prev,
          perPage: paginationDataRetrieved.per_page,
          offset: paginationDataRetrieved.offset,
          totalPages: paginationDataRetrieved.total_pages,
        };
        setPagination(paginationData);
      }

      console.log(data);
    } catch (err) {
      setError(err.message);
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (gender !== "unisex") fetchFilteredProducts();
  }, [filterParams]);

  const [campaignLoading, setCampaignLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [campaignParams, setCampaignParams] = useState({
    page: 1,
    per_page: 4,
    limit: 4,
    gender: gender,
  });

  const fetchCampaigns = async () => {
    try {
      setCampaignLoading(true);
      const data = await getCampaigns(campaignParams);
      const retrievedCampaigns = data?.data?.campaigns || [];
      setCampaigns(retrievedCampaigns);
    } catch (err) {
      setError(err.message);
    } finally {
      setCampaignLoading(false);
    }
  };

  useEffect(() => {
    if (campaignParams) {
      fetchCampaigns();
    }
  }, [campaignParams]);

  const toggleFilter = () => {
    setFilter((prev) => !prev);
    setFour((prev) => prev && width > 1300);
  };

  const handleSort = (data, arrayType = "products") => {
    // Make a copy of the original array to avoid mutating the original
    const sortedArray = arrayType === "brands" ? [...brands] : [...products];

    switch (data.sort) {
      // Brand sorting cases
      case "name":
        sortedArray.sort((a, b) => {
          const nameA = a.name.toLowerCase();
          const nameB = b.name.toLowerCase();
          return data.order === "ASC"
            ? nameA.localeCompare(nameB)
            : nameB.localeCompare(nameA);
        });
        break;

      // Product sorting cases
      case "created_at":
        // Using id as proxy for creation date
        sortedArray.sort((a, b) =>
          data.order === "DESC" ? b.id - a.id : a.id - b.id
        );
        break;

      case "price":
        sortedArray.sort((a, b) => {
          // Handle discounted prices if apply_discount is true
          const priceA = a.apply_discount
            ? a.price * (1 - a.discount / 100)
            : a.price;
          const priceB = b.apply_discount
            ? b.price * (1 - b.discount / 100)
            : b.price;
          return data.order === "ASC" ? priceA - priceB : priceB - priceA;
        });
        break;

      default:
        // No sorting if invalid sort field
        break;
    }

    setProducts(sortedArray);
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
        availability: data.available,
      }));
    }
  };

  const handleFiltering = () => {
    fetchFilteredProducts();
  };

  const resetFilter = () => {
    setError(false);
    setParams({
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
        setParams((prevParams) => ({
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
  const tempHead = () => {
    if (gender === "unisex") return "Shop";
    if (gender === "female") return "Women";
    if (gender === "male") return "Men";
    if (gender === "kids") return "Kids";
  };

  return (
    <div className="homepage">
      <Navigation />
      <section>
        {campaignLoading ? (
          <div>
            <Loader />
          </div>
        ) : campaigns.length > 0 ? (
          <Swiper
            cssMode={true}
            navigation={true}
            pagination={true}
            mousewheel={true}
            keyboard={true}
            loop={true} // enables looping
            autoplay={{
              delay: 3000, // time between slides (ms)
              disableOnInteraction: true, // stops autoplay after user interacts
              pauseOnMouseEnter: true,
            }}
            modules={[
              SwiperNavigation,
              SwiperPagination,
              Mousewheel,
              Keyboard,
              Autoplay,
            ]}
            className="campaignSwiper"
          >
            {campaigns.map((campaign) => {
              let pgColor = null;
              if (campaign.status === "active") {
                pgColor = "rgba(31, 193, 107, 1)";
              } else if (campaign.status == "ended") {
                pgColor = "rgba(251, 55, 72, 1)";
              } else {
                pgColor = "rgba(225, 228, 234, 1)";
              }
              return (
                <SwiperSlide key={campaign.id} className="campaign-slide">
                  <CampaignInfo campaign={campaign} pgColor={pgColor} />
                  <div className="illustration">
                    <img src={campaign.media[0]} />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <div>No campaigns</div>
        )}
      </section>
      <div className="shop-header">
        <h2>{tempHead()}</h2>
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
          {error && <div className="errrrr">{error} </div>}
          {!loading && !error && (
            <div
              style={{ marginBottom: "20px" }}
              className={`product-list ${four ? "setfour" : ""}`}
            >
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

          {pagination && (
            <Pagination
              data={pagination}
              onPageChange={(newPage) => {
                setParams((prevParams) => ({
                  ...prevParams,
                  page: newPage,
                }));
              }}
            />
          )}

          {/* <div className="more">
            {pagination && pagination.has_next && (
              <button onClick={() => moreProducts()}>Load More</button>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}

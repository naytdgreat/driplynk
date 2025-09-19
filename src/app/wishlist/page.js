"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Filter from "../../../components/ui/products/filter";
import Product from "../../../components/ui/products/product";
import Sort from "../../../components/ui/products/sort";
import "../../../src/styles/styles.css";
import api from "@/api/api";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Loader from "../../../components/ui/loader";

function useScreenSize() {
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return screenSize;
}

export default function Wishlist() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState(false);
  const { width } = useScreenSize();
  const [four, setFour] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [filterParams, setFilterParams] = useState({ page: 1, limit: 6 });
  const [params, setParams] = useState({
    page: 1,
    per_page: 6,
    limit: 6,
    sort: "created_at",
    order: "DESC",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const fetchWishlist = async (more = false) => {
    try {
      setLoading(true);
      setError(null);

      const queryString = new URLSearchParams(params).toString();
      const response = await api.get(`/user/wishlist?${queryString}`);

      const data = response?.data?.data || response?.data || response;
      const items = data?.wishlist || data?.items || [];
      const pagination = data?.pagination || null;

      if (more) {
        setWishlist((prev) => [...prev, ...items]);
      } else {
        setWishlist(items);
      }
      setPagination(pagination);
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
      setError(error.message || "Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  const fetchFilteredWishlist = async (more = false) => {
    try {
      setLoading(true);
      setError(null);

      const queryString = new URLSearchParams(filterParams).toString();
      const response = await api.get(`/user/filter-wishlist?${queryString}`);

      const data = response?.data?.data || response?.data || response;
      const items = data?.wishlist || data?.items || [];
      const pagination = data?.pagination || null;

      if (more) {
        setWishlist((prev) => [...prev, ...items]);
      } else {
        setWishlist(items);
      }
      setPagination(pagination);
    } catch (error) {
      console.error("Failed to fetch filtered wishlist:", error);
      setError(error.message || "Failed to filter wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    }
  }, [params, isAuthenticated]);

  const toggleFilter = () => {
    setFilter(!filter);
    setFour(filter && width > 1300);
  };

  const handleSort = (data, arrayType = "products") => {
    // Make a copy of the original array to avoid mutating the original
    const sortedArray = arrayType === "brands" ? [...brands] : [...wishlist];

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

    setWishlist(sortedArray);
  };

  const handleFilterSelection = (data) => {
    setFilterParams((prev) => ({
      ...prev,
      ...(data.type === "category" && { category_id: data.category_id }),
      ...(data.type === "price" && {
        min_price: data.min_price,
        max_price: data.max_price,
      }),
      ...(data.type === "gender" && { gender: data.gender }),
      ...(data.type === "date_range" && { date_range: data.date_range }),
      ...(data.type === "available" && { available: data.available }),
      page: 1, // Reset to first page when filtering
    }));
  };

  const handleFiltering = () => {
    fetchFilteredWishlist();
  };

  const resetFilter = () => {
    setError(null);
    setParams({
      page: 1,
      per_page: 6,
      limit: 6,
      sort: "created_at",
      order: "DESC",
    });
    setFilterParams({
      page: 1,
      limit: 6,
    });
    fetchWishlist();
  };

  const loadMore = () => {
    if (filter) {
      setFilterParams((prev) => ({ ...prev, page: prev.page + 1 }));
      fetchFilteredWishlist(true);
    } else {
      setParams((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  // Calculate total items and price
  const totalItems = wishlist.length;
  const totalPrice = wishlist.reduce(
    (sum, item) => sum + (item.price - item.price * (item.discount / 100) || 0),
    0
  );

  return (
    <div className="Wishlistpage">
      <Navigation />
      <div className="shop-header">
        <h2>Wishlist</h2>
        <div className="count-total">
          <div>
            <h2>
              {totalItems} <span>items</span>
            </h2>
          </div>
          <div>
            <h2>
              ${totalPrice.toFixed(2)} <span>total</span>
            </h2>
          </div>
        </div>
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
              alt="Filter toggle"
            />
          </div>
          <Sort onSort={handleSort} />
        </div>
      </div>
      <div className="main">
        <aside className={`${filter ? "" : "off"}`}>
          <div className="filtering">
            <Filter name="Category" onSelect={handleFilterSelection} />
            <Filter name="Gender" onSelect={handleFilterSelection} />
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
          {error && <div className="error">{error}</div>}
          {!loading && !error && (
            <>
              <div className={`product-list ${four ? "setfour" : ""}`}>
                {wishlist.length > 0 ? (
                  wishlist.map((product) => (
                    <Product
                      key={product.id}
                      product={product}
                      onWishlist={true} // Explicitly set this to true for wishlist items
                      onWishlistChange={fetchWishlist}
                    />
                  ))
                ) : (
                  <div className="empty-wishlist">Your wishlist is empty</div>
                )}
              </div>
              {pagination?.has_next && (
                <div className="load-more">
                  <button onClick={loadMore}>Load More</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
